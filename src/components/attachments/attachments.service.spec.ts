import {
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { AttachmentsService } from './attachments.service';

describe('AttachmentsService', () => {
  let service: AttachmentsService;
  let prismaMock: {
    attachments: {
      create: jest.Mock;
      findMany: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  const sampleRecord = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'contract',
    extension: 'pdf',
    path: 'uploads/lawsuits/contract.pdf',
    lawsuitId: 'lawsuit-1',
    lawsuit: { id: 'lawsuit-1', case_number: 'CASE-2026-001' },
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
  };

  beforeEach(async () => {
    prismaMock = {
      attachments: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AttachmentsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<AttachmentsService>(AttachmentsService);
  });

  it('creates an attachment', async () => {
    prismaMock.attachments.create.mockResolvedValue(sampleRecord);

    const result = await service.create({
      name: 'contract',
      extension: 'pdf',
      path: 'uploads/lawsuits/contract.pdf',
      lawsuitId: 'lawsuit-1',
    });

    expect(result).toEqual(sampleRecord);
    expect(prismaMock.attachments.create).toHaveBeenCalledTimes(1);
  });

  it('throws BadRequestException on invalid lawsuitId', async () => {
    prismaMock.attachments.create.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Foreign key constraint failed', {
        code: 'P2003',
        clientVersion: '6.19.3',
      }),
    );

    await expect(
      service.create({
        name: 'contract',
        extension: 'pdf',
        path: 'uploads/lawsuits/contract.pdf',
        lawsuitId: 'missing-lawsuit',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('returns all attachments', async () => {
    prismaMock.attachments.findMany.mockResolvedValue([sampleRecord]);
    await expect(service.findAll()).resolves.toEqual([sampleRecord]);
  });

  it('returns an attachment by id and throws NotFoundException when missing', async () => {
    prismaMock.attachments.findUnique.mockResolvedValueOnce(sampleRecord);
    await expect(service.findOne(sampleRecord.id)).resolves.toEqual(
      sampleRecord,
    );

    prismaMock.attachments.findUnique.mockResolvedValueOnce(null);
    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  it('updates an attachment and maps P2025/P2003 errors', async () => {
    prismaMock.attachments.update.mockResolvedValueOnce(sampleRecord);
    await expect(
      service.update(sampleRecord.id, { name: 'updated-contract' }),
    ).resolves.toEqual(sampleRecord);

    prismaMock.attachments.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update('missing', { name: 'X' }),
    ).rejects.toThrow(NotFoundException);

    prismaMock.attachments.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Foreign key constraint failed', {
        code: 'P2003',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update(sampleRecord.id, { lawsuitId: 'bad-id' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('deletes an attachment and throws NotFoundException when missing', async () => {
    prismaMock.attachments.delete.mockResolvedValueOnce({
      id: sampleRecord.id,
    });
    await expect(service.remove(sampleRecord.id)).resolves.toEqual({
      id: sampleRecord.id,
    });

    prismaMock.attachments.delete.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);
  });
});
