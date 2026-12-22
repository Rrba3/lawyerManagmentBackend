import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { SectorsService } from './sectors.service';

describe('SectorsService', () => {
  let service: SectorsService;
  let prismaMock: {
    sector: {
      create: jest.Mock;
      findMany: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  const sampleRecord = {
    id: 'finance',
    name: 'Finance',
    code: 'FIN',
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
  };

  beforeEach(async () => {
    prismaMock = {
      sector: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SectorsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<SectorsService>(SectorsService);
  });

  it('creates a sector', async () => {
    prismaMock.sector.create.mockResolvedValue(sampleRecord);

    const result = await service.create({
      id: 'finance',
      name: 'Finance',
      code: 'FIN',
    });

    expect(result).toEqual(sampleRecord);
    expect(prismaMock.sector.create).toHaveBeenCalledTimes(1);
  });

  it('throws ConflictException when creating duplicate id, name, or code', async () => {
    prismaMock.sector.create.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );

    await expect(
      service.create({
        id: 'finance',
        name: 'Finance',
        code: 'FIN',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('returns all sectors', async () => {
    prismaMock.sector.findMany.mockResolvedValue([sampleRecord]);
    await expect(service.findAll()).resolves.toEqual([sampleRecord]);
  });

  it('returns a sector by id and throws NotFoundException when missing', async () => {
    prismaMock.sector.findUnique.mockResolvedValueOnce(sampleRecord);
    await expect(service.findOne('finance')).resolves.toEqual(sampleRecord);

    prismaMock.sector.findUnique.mockResolvedValueOnce(null);
    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  it('updates a sector and maps P2025/P2002 errors', async () => {
    prismaMock.sector.update.mockResolvedValueOnce(sampleRecord);
    await expect(
      service.update('finance', { name: 'Financial Services' }),
    ).resolves.toEqual(sampleRecord);

    prismaMock.sector.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update('missing', { name: 'X' }),
    ).rejects.toThrow(NotFoundException);

    prismaMock.sector.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update('finance', { code: 'DUP' }),
    ).rejects.toThrow(ConflictException);
  });

  it('deletes a sector and throws NotFoundException when missing', async () => {
    prismaMock.sector.delete.mockResolvedValueOnce({ id: 'finance' });
    await expect(service.remove('finance')).resolves.toEqual({
      id: 'finance',
    });

    prismaMock.sector.delete.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);
  });
});
