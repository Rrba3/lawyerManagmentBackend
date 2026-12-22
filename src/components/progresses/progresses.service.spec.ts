import {
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { ProgressesService } from './progresses.service';

describe('ProgressesService', () => {
  let service: ProgressesService;
  let prismaMock: {
    progress: {
      create: jest.Mock;
      findMany: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  const sampleRecord = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'Initial pleading',
    description: 'File the complaint',
    order: 1,
    startDate: new Date('2026-01-10T00:00:00Z'),
    endDate: null,
    statusId: 'status-1',
    lawsuitId: 'lawsuit-1',
    status: { id: 'status-1', name: 'Pending', color: '#F59E0B' },
    lawsuit: { id: 'lawsuit-1', case_number: 'CASE-2026-001' },
  };

  beforeEach(async () => {
    prismaMock = {
      progress: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProgressesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<ProgressesService>(ProgressesService);
  });

  it('creates a progress step', async () => {
    prismaMock.progress.create.mockResolvedValue(sampleRecord);

    const result = await service.create({
      name: 'Initial pleading',
      order: 1,
      statusId: 'status-1',
      lawsuitId: 'lawsuit-1',
    });

    expect(result).toEqual(sampleRecord);
    expect(prismaMock.progress.create).toHaveBeenCalledTimes(1);
  });

  it('throws BadRequestException on invalid statusId or lawsuitId', async () => {
    prismaMock.progress.create.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Foreign key constraint failed', {
        code: 'P2003',
        clientVersion: '6.19.3',
      }),
    );

    await expect(
      service.create({
        name: 'Initial pleading',
        order: 1,
        statusId: 'missing-status',
        lawsuitId: 'missing-lawsuit',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('returns all progress steps', async () => {
    prismaMock.progress.findMany.mockResolvedValue([sampleRecord]);
    await expect(service.findAll()).resolves.toEqual([sampleRecord]);
  });

  it('returns a progress step by id and throws NotFoundException when missing', async () => {
    prismaMock.progress.findUnique.mockResolvedValueOnce(sampleRecord);
    await expect(service.findOne(sampleRecord.id)).resolves.toEqual(
      sampleRecord,
    );

    prismaMock.progress.findUnique.mockResolvedValueOnce(null);
    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  it('updates a progress step and maps P2025/P2003 errors', async () => {
    prismaMock.progress.update.mockResolvedValueOnce(sampleRecord);
    await expect(
      service.update(sampleRecord.id, { order: 2 }),
    ).resolves.toEqual(sampleRecord);

    prismaMock.progress.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update('missing', { name: 'X' }),
    ).rejects.toThrow(NotFoundException);

    prismaMock.progress.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Foreign key constraint failed', {
        code: 'P2003',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update(sampleRecord.id, { statusId: 'bad-id' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('deletes a progress step and throws NotFoundException when missing', async () => {
    prismaMock.progress.delete.mockResolvedValueOnce({ id: sampleRecord.id });
    await expect(service.remove(sampleRecord.id)).resolves.toEqual({
      id: sampleRecord.id,
    });

    prismaMock.progress.delete.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);
  });
});
