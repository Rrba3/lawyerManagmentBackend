import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateStatusDto } from './dto/create-status.dto';
import { UpdateStatusDto } from './dto/update-status.dto';

const STATUS_SELECT = {
  id: true,
  name: true,
  color: true,
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class StatusesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateStatusDto) {
    return this.prisma.status.create({
      data: {
        name: data.name,
        color: data.color,
      },
      select: STATUS_SELECT,
    });
  }

  async findAll() {
    return this.prisma.status.findMany({
      select: STATUS_SELECT,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const status = await this.prisma.status.findUnique({
      where: { id },
      select: STATUS_SELECT,
    });

    if (!status) {
      throw new NotFoundException(`Status ${id} not found`);
    }

    return status;
  }

  async update(id: string, data: UpdateStatusDto) {
    try {
      return await this.prisma.status.update({
        where: { id },
        data,
        select: STATUS_SELECT,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Status ${id} not found`);
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.status.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Status ${id} not found`);
        }
        if (error.code === 'P2003') {
          throw new BadRequestException(
            'Cannot delete Status because related progresses exist',
          );
        }
      }
      throw error;
    }
  }
}
