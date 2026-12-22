import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateLawsuitDto } from './dto/create-lawsuit.dto';
import { UpdateLawsuitDto } from './dto/update-lawsuit.dto';

const LAWSUIT_SELECT = {
  id: true,
  case_number: true,
  lawsuit_type_id: true,
  courtId: true,
  lawsuit_type: {
    select: {
      id: true,
      name: true,
      color: true,
    },
  },
  court: {
    select: {
      id: true,
      name: true,
      city: true,
    },
  },
} as const;

@Injectable()
export class LawsuitsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateLawsuitDto) {
    try {
      return await this.prisma.lawsuit.create({
        data: {
          case_number: data.case_number,
          lawsuit_type_id: data.lawsuit_type_id,
          courtId: data.courtId,
        },
        select: LAWSUIT_SELECT,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2002') {
          throw new ConflictException(
            'Lawsuit with this case_number already exists',
          );
        }
        if (error.code === 'P2003') {
          throw new BadRequestException(
            'Invalid lawsuit_type_id or courtId reference',
          );
        }
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.lawsuit.findMany({
      select: LAWSUIT_SELECT,
      orderBy: { case_number: 'asc' },
    });
  }

  async findOne(id: string) {
    const lawsuit = await this.prisma.lawsuit.findUnique({
      where: { id },
      select: LAWSUIT_SELECT,
    });

    if (!lawsuit) {
      throw new NotFoundException(`Lawsuit ${id} not found`);
    }

    return lawsuit;
  }

  async update(id: string, data: UpdateLawsuitDto) {
    try {
      return await this.prisma.lawsuit.update({
        where: { id },
        data,
        select: LAWSUIT_SELECT,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Lawsuit ${id} not found`);
        }
        if (error.code === 'P2002') {
          throw new ConflictException(
            'Lawsuit with this case_number already exists',
          );
        }
        if (error.code === 'P2003') {
          throw new BadRequestException(
            'Invalid lawsuit_type_id or courtId reference',
          );
        }
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.lawsuit.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Lawsuit ${id} not found`);
        }
        if (error.code === 'P2003') {
          throw new BadRequestException(
            'Cannot delete Lawsuit because related records exist',
          );
        }
      }
      throw error;
    }
  }
}
