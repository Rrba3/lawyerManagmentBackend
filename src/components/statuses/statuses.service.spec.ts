import {
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { StatusesService } from './statuses.service';

describe('StatusesService', () => {
  let service: StatusesService;
  let prismaMock: {
    status: {
      create: jest.Mock;
      findMany: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  const sampleRecord = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'Pending',
    color: '#F59E0B',
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
  };

  beforeEach(async () => {
    prismaMock = {
      status: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StatusesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<StatusesService>(StatusesService);
  });

  it('creates a status', async () => {
    prismaMock.status.create.mockResolvedValue(sampleRecord);

    const result = await service.create({
      name: 'Pending',
      color: '#F59E0B',
    });

    expect(result).toEqual(sampleRecord);
    expect(prismaMock.status.create).toHaveBeenCalledTimes(1);
  });

  it('returns all statuses', async () => {
    prismaMock.status.findMany.mockResolvedValue([sampleRecord]);
    await expect(service.findAll()).resolves.toEqual([sampleRecord]);
  });

  it('returns a status by id and throws NotFoundException when missing', async () => {
    prismaMock.status.findUnique.mockResolvedValueOnce(sampleRecord);
    await expect(service.findOne(sampleRecord.id)).resolves.toEqual(
      sampleRecord,
    );

    prismaMock.status.findUnique.mockResolvedValueOnce(null);
    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  it('updates a status and maps P2025 errors', async () => {
    prismaMock.status.update.mockResolvedValueOnce(sampleRecord);
    await expect(
      service.update(sampleRecord.id, { color: '#10B981' }),
    ).resolves.toEqual(sampleRecord);

    prismaMock.status.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update('missing', { name: 'X' }),
    ).rejects.toThrow(NotFoundException);
  });

  it('deletes a status and maps P2025/P2003 errors', async () => {
    prismaMock.status.delete.mockResolvedValueOnce({ id: sampleRecord.id });
    await expect(service.remove(sampleRecord.id)).resolves.toEqual({
      id: sampleRecord.id,
    });

    prismaMock.status.delete.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);

    prismaMock.status.delete.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Foreign key constraint failed', {
        code: 'P2003',
        clientVersion: '6.19.3',
      }),
    );
    await expect(service.remove(sampleRecord.id)).rejects.toThrow(
      BadRequestException,
    );
  });
});
