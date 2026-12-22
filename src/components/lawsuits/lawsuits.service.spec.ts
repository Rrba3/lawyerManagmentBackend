import {
  BadRequestException,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { LawsuitsService } from './lawsuits.service';

describe('LawsuitsService', () => {
  let service: LawsuitsService;
  let prismaMock: {
    lawsuit: {
      create: jest.Mock;
      findMany: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  const sampleRecord = {
    id: '550e8400-e29b-41d4-a716-446655440000',
    case_number: 'CASE-2026-001',
    lawsuit_type_id: 'type-1',
    courtId: 'court-1',
    lawsuit_type: {
      id: 'type-1',
      name: 'Civil',
      color: '#1D4ED8',
    },
    court: {
      id: 'court-1',
      name: 'Sfax First Instance Court',
      city: 'Sfax',
    },
  };

  beforeEach(async () => {
    prismaMock = {
      lawsuit: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        LawsuitsService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<LawsuitsService>(LawsuitsService);
  });

  it('creates a lawsuit', async () => {
    prismaMock.lawsuit.create.mockResolvedValue(sampleRecord);

    const result = await service.create({
      case_number: 'CASE-2026-001',
      lawsuit_type_id: 'type-1',
      courtId: 'court-1',
    });

    expect(result).toEqual(sampleRecord);
    expect(prismaMock.lawsuit.create).toHaveBeenCalledTimes(1);
  });

  it('throws ConflictException on duplicate case_number and BadRequestException on invalid foreign key', async () => {
    prismaMock.lawsuit.create.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );

    await expect(
      service.create({
        case_number: 'CASE-2026-001',
        lawsuit_type_id: 'type-1',
      }),
    ).rejects.toThrow(ConflictException);

    prismaMock.lawsuit.create.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Foreign key constraint failed', {
        code: 'P2003',
        clientVersion: '6.19.3',
      }),
    );

    await expect(
      service.create({
        case_number: 'CASE-2026-002',
        lawsuit_type_id: 'missing-type',
      }),
    ).rejects.toThrow(BadRequestException);
  });

  it('returns all lawsuits', async () => {
    prismaMock.lawsuit.findMany.mockResolvedValue([sampleRecord]);
    await expect(service.findAll()).resolves.toEqual([sampleRecord]);
  });

  it('returns a lawsuit by id and throws NotFoundException when missing', async () => {
    prismaMock.lawsuit.findUnique.mockResolvedValueOnce(sampleRecord);
    await expect(service.findOne(sampleRecord.id)).resolves.toEqual(sampleRecord);

    prismaMock.lawsuit.findUnique.mockResolvedValueOnce(null);
    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  it('updates a lawsuit and maps P2025/P2002/P2003 errors', async () => {
    prismaMock.lawsuit.update.mockResolvedValueOnce(sampleRecord);
    await expect(
      service.update(sampleRecord.id, { courtId: null }),
    ).resolves.toEqual(sampleRecord);

    prismaMock.lawsuit.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update('missing', { case_number: 'CASE-999' }),
    ).rejects.toThrow(NotFoundException);

    prismaMock.lawsuit.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update(sampleRecord.id, { case_number: 'DUP' }),
    ).rejects.toThrow(ConflictException);

    prismaMock.lawsuit.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Foreign key constraint failed', {
        code: 'P2003',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update(sampleRecord.id, { lawsuit_type_id: 'bad-id' }),
    ).rejects.toThrow(BadRequestException);
  });

  it('deletes a lawsuit and maps P2025/P2003 errors', async () => {
    prismaMock.lawsuit.delete.mockResolvedValueOnce({ id: sampleRecord.id });
    await expect(service.remove(sampleRecord.id)).resolves.toEqual({
      id: sampleRecord.id,
    });

    prismaMock.lawsuit.delete.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);

    prismaMock.lawsuit.delete.mockRejectedValueOnce(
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
