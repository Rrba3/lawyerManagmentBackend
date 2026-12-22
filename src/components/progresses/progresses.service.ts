import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateProgressDto } from './dto/create-progress.dto';
import { UpdateProgressDto } from './dto/update-progress.dto';

const PROGRESS_SELECT = {
  id: true,
  name: true,
  description: true,
  order: true,
  startDate: true,
  endDate: true,
  statusId: true,
  lawsuitId: true,
  status: {
    select: {
      id: true,
      name: true,
      color: true,
    },
  },
  lawsuit: {
    select: {
      id: true,
      case_number: true,
    },
  },
} as const;

function toDate(value?: string | null) {
  return value ? new Date(value) : value;
}

@Injectable()
export class ProgressesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateProgressDto) {
    try {
      return await this.prisma.progress.create({
        data: {
          name: data.name,
          description: data.description,
          order: data.order,
          startDate: toDate(data.startDate),
          endDate: toDate(data.endDate),
          statusId: data.statusId,
          lawsuitId: data.lawsuitId,
        },
        select: PROGRESS_SELECT,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new BadRequestException(
          'Invalid statusId or lawsuitId reference',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.progress.findMany({
      select: PROGRESS_SELECT,
      orderBy: [{ lawsuitId: 'asc' }, { order: 'asc' }],
    });
  }

  async findOne(id: string) {
    const progress = await this.prisma.progress.findUnique({
      where: { id },
      select: PROGRESS_SELECT,
    });

    if (!progress) {
      throw new NotFoundException(`Progress ${id} not found`);
    }

    return progress;
  }

  async update(id: string, data: UpdateProgressDto) {
    const updateData = {
      ...data,
      startDate:
        data.startDate === undefined ? undefined : toDate(data.startDate),
      endDate: data.endDate === undefined ? undefined : toDate(data.endDate),
    };

    try {
      return await this.prisma.progress.update({
        where: { id },
        data: updateData,
        select: PROGRESS_SELECT,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Progress ${id} not found`);
        }
        if (error.code === 'P2003') {
          throw new BadRequestException(
            'Invalid statusId or lawsuitId reference',
          );
        }
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.progress.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Progress ${id} not found`);
      }
      throw error;
    }
  }
}
