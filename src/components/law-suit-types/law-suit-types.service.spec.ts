import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { LawSuitTypesService } from './law-suit-types.service';

describe('LawSuitTypesService', () => {
  let service: LawSuitTypesService;
  let prismaMock: {
    lawsuitType: {
      create: jest.Mock;
      findMany: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  const sampleRecord = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'Civil',
    color: '#1D4ED8',
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
  };

  beforeEach(async () => {
    prismaMock = {
      lawsuitType: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LawSuitTypesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<LawSuitTypesService>(LawSuitTypesService);
  });

  it('creates a lawsuit type', async () => {
    prismaMock.lawsuitType.create.mockResolvedValue(sampleRecord);

    const result = await service.create({
      name: 'Civil',
      color: '#1D4ED8',
    });

    expect(result).toEqual(sampleRecord);
    expect(prismaMock.lawsuitType.create).toHaveBeenCalledTimes(1);
  });

  it('throws ConflictException when creating duplicate name', async () => {
    prismaMock.lawsuitType.create.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );

    await expect(
      service.create({
        name: 'Civil',
        color: '#1D4ED8',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('returns all lawsuit types', async () => {
    prismaMock.lawsuitType.findMany.mockResolvedValue([sampleRecord]);
    await expect(service.findAll()).resolves.toEqual([sampleRecord]);
  });

  it('returns a lawsuit type by id and throws NotFoundException when missing', async () => {
    prismaMock.lawsuitType.findUnique.mockResolvedValueOnce(sampleRecord);
    await expect(service.findOne(sampleRecord.id)).resolves.toEqual(
      sampleRecord,
    );

    prismaMock.lawsuitType.findUnique.mockResolvedValueOnce(null);
    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  it('updates a lawsuit type and maps P2025/P2002 errors', async () => {
    prismaMock.lawsuitType.update.mockResolvedValueOnce(sampleRecord);
    await expect(
      service.update(sampleRecord.id, { name: 'Criminal' }),
    ).resolves.toEqual(sampleRecord);

    prismaMock.lawsuitType.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update('missing', { name: 'X' }),
    ).rejects.toThrow(NotFoundException);

    prismaMock.lawsuitType.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update(sampleRecord.id, { name: 'Duplicate' }),
    ).rejects.toThrow(ConflictException);
  });

  it('deletes a lawsuit type and maps P2025/P2003 errors', async () => {
    prismaMock.lawsuitType.delete.mockResolvedValueOnce({
      id: sampleRecord.id,
    });
    await expect(service.remove(sampleRecord.id)).resolves.toEqual({
      id: sampleRecord.id,
    });

    prismaMock.lawsuitType.delete.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);

    prismaMock.lawsuitType.delete.mockRejectedValueOnce(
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
