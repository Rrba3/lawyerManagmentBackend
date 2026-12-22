import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CourtsService } from './courts.service';

describe('CourtsService', () => {
  let service: CourtsService;
  let prismaMock: {
    court: {
      create: jest.Mock;
      findMany: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  const sampleRecord = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    name: 'Sfax First Instance Court',
    country: 'Tunisia',
    city: 'Sfax',
    governate: 'Sfax',
    postal_code: '3000',
    address: 'Avenue Habib Bourguiba',
    phone: '+21674200000',
    email: 'contact@court.tn',
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
  };

  beforeEach(async () => {
    prismaMock = {
      court: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CourtsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<CourtsService>(CourtsService);
  });

  it('creates a court', async () => {
    prismaMock.court.create.mockResolvedValue(sampleRecord);

    const result = await service.create({
      name: 'Sfax First Instance Court',
      country: 'Tunisia',
      city: 'Sfax',
    });

    expect(result).toEqual(sampleRecord);
    expect(prismaMock.court.create).toHaveBeenCalledTimes(1);
  });

  it('throws ConflictException when creating duplicate name, phone, or email', async () => {
    prismaMock.court.create.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );

    await expect(
      service.create({
        name: 'Sfax First Instance Court',
        country: 'Tunisia',
        city: 'Sfax',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('returns all courts', async () => {
    prismaMock.court.findMany.mockResolvedValue([sampleRecord]);
    await expect(service.findAll()).resolves.toEqual([sampleRecord]);
  });

  it('returns a court by id and throws NotFoundException when missing', async () => {
    prismaMock.court.findUnique.mockResolvedValueOnce(sampleRecord);
    await expect(service.findOne(sampleRecord.id)).resolves.toEqual(
      sampleRecord,
    );

    prismaMock.court.findUnique.mockResolvedValueOnce(null);
    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  it('updates a court and maps P2025/P2002 errors', async () => {
    prismaMock.court.update.mockResolvedValueOnce(sampleRecord);
    await expect(
      service.update(sampleRecord.id, { city: 'Tunis' }),
    ).resolves.toEqual(sampleRecord);

    prismaMock.court.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update('missing', { city: 'X' }),
    ).rejects.toThrow(NotFoundException);

    prismaMock.court.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update(sampleRecord.id, { name: 'Duplicate' }),
    ).rejects.toThrow(ConflictException);
  });

  it('deletes a court and maps P2025/P2003 errors', async () => {
    prismaMock.court.delete.mockResolvedValueOnce({ id: sampleRecord.id });
    await expect(service.remove(sampleRecord.id)).resolves.toEqual({
      id: sampleRecord.id,
    });

    prismaMock.court.delete.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);

    prismaMock.court.delete.mockRejectedValueOnce(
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
