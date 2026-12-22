import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateSectorDto } from './dto/create-sector.dto';
import { UpdateSectorDto } from './dto/update-sector.dto';

const SECTOR_SELECT = {
  id: true,
  name: true,
  code: true,
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class SectorsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateSectorDto) {
    try {
      return await this.prisma.sector.create({
        data: {
          id: data.id,
          name: data.name,
          code: data.code,
        },
        select: SECTOR_SELECT,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Sector with this id, name, or code already exists',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.sector.findMany({
      select: SECTOR_SELECT,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const sector = await this.prisma.sector.findUnique({
      where: { id },
      select: SECTOR_SELECT,
    });

    if (!sector) {
      throw new NotFoundException(`Sector ${id} not found`);
    }

    return sector;
  }

  async update(id: string, data: UpdateSectorDto) {
    try {
      return await this.prisma.sector.update({
        where: { id },
        data,
        select: SECTOR_SELECT,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Sector ${id} not found`);
        }
        if (error.code === 'P2002') {
          throw new ConflictException(
            'Sector with this name or code already exists',
          );
        }
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.sector.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Sector ${id} not found`);
      }
      throw error;
    }
  }
}
