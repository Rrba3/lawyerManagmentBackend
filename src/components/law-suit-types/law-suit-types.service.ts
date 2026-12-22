import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateLawSuitTypeDto } from './dto/create-law-suit-type.dto';
import { UpdateLawSuitTypeDto } from './dto/update-law-suit-type.dto';

const LAW_SUIT_TYPE_SELECT = {
  id: true,
  name: true,
  color: true,
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class LawSuitTypesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateLawSuitTypeDto) {
    try {
      return await this.prisma.lawsuitType.create({
        data: {
          name: data.name,
          color: data.color,
        },
        select: LAW_SUIT_TYPE_SELECT,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Lawsuit type with this name already exists',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.lawsuitType.findMany({
      select: LAW_SUIT_TYPE_SELECT,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const lawsuitType = await this.prisma.lawsuitType.findUnique({
      where: { id },
      select: LAW_SUIT_TYPE_SELECT,
    });

    if (!lawsuitType) {
      throw new NotFoundException(`Lawsuit type ${id} not found`);
    }

    return lawsuitType;
  }

  async update(id: string, data: UpdateLawSuitTypeDto) {
    try {
      return await this.prisma.lawsuitType.update({
        where: { id },
        data,
        select: LAW_SUIT_TYPE_SELECT,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Lawsuit type ${id} not found`);
        }
        if (error.code === 'P2002') {
          throw new ConflictException(
            'Lawsuit type with this name already exists',
          );
        }
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.lawsuitType.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Lawsuit type ${id} not found`);
        }
        if (error.code === 'P2003') {
          throw new BadRequestException(
            'Cannot delete LawsuitType because related lawsuits exist',
          );
        }
      }
      throw error;
    }
  }
}
