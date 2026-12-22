import { ConflictException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { ClientTypesService } from './client-types.service';

describe('ClientTypesService', () => {
  let service: ClientTypesService;
  let prismaMock: {
    clientType: {
      create: jest.Mock;
      findMany: jest.Mock;
      findUnique: jest.Mock;
      update: jest.Mock;
      delete: jest.Mock;
    };
  };

  const sampleRecord = {
    id: 'corporate',
    name: 'Corporate',
    visible_columns: ['name', 'email'],
    discount: '10.5',
    createdAt: new Date('2026-01-01T00:00:00Z'),
    updatedAt: new Date('2026-01-01T00:00:00Z'),
  };

  beforeEach(async () => {
    prismaMock = {
      clientType: {
        create: jest.fn(),
        findMany: jest.fn(),
        findUnique: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
      },
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ClientTypesService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get<ClientTypesService>(ClientTypesService);
  });

  it('creates a client type', async () => {
    prismaMock.clientType.create.mockResolvedValue(sampleRecord);

    const result = await service.create({
      id: 'corporate',
      name: 'Corporate',
      visible_columns: ['name', 'email'],
      discount: 10.5,
    });

    expect(result).toEqual(sampleRecord);
    expect(prismaMock.clientType.create).toHaveBeenCalledTimes(1);
  });

  it('throws ConflictException when creating duplicate id or name', async () => {
    prismaMock.clientType.create.mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );

    await expect(
      service.create({
        id: 'corporate',
        name: 'Corporate',
        visible_columns: ['name'],
        discount: 0,
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('returns all client types', async () => {
    prismaMock.clientType.findMany.mockResolvedValue([sampleRecord]);
    await expect(service.findAll()).resolves.toEqual([sampleRecord]);
  });

  it('returns a client type by id and throws NotFoundException when missing', async () => {
    prismaMock.clientType.findUnique.mockResolvedValueOnce(sampleRecord);
    await expect(service.findOne('corporate')).resolves.toEqual(sampleRecord);

    prismaMock.clientType.findUnique.mockResolvedValueOnce(null);
    await expect(service.findOne('missing')).rejects.toThrow(NotFoundException);
  });

  it('updates a client type and maps P2025/P2002 errors', async () => {
    prismaMock.clientType.update.mockResolvedValueOnce(sampleRecord);
    await expect(
      service.update('corporate', { name: 'Corporate Updated' }),
    ).resolves.toEqual(sampleRecord);

    prismaMock.clientType.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update('missing', { name: 'X' }),
    ).rejects.toThrow(NotFoundException);

    prismaMock.clientType.update.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
      }),
    );
    await expect(
      service.update('corporate', { name: 'Duplicate' }),
    ).rejects.toThrow(ConflictException);
  });

  it('deletes a client type and throws NotFoundException when missing', async () => {
    prismaMock.clientType.delete.mockResolvedValueOnce({ id: 'corporate' });
    await expect(service.remove('corporate')).resolves.toEqual({
      id: 'corporate',
    });

    prismaMock.clientType.delete.mockRejectedValueOnce(
      new Prisma.PrismaClientKnownRequestError('Record not found', {
        code: 'P2025',
        clientVersion: '6.19.3',
      }),
    );
    await expect(service.remove('missing')).rejects.toThrow(NotFoundException);
  });
});
