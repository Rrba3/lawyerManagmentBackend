import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';

const TAG_SELECT = {
  id: true,
  name: true,
  color: true,
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class TagsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateTagDto) {
    return this.prisma.tag.create({
      data: {
        name: data.name,
        color: data.color,
      },
      select: TAG_SELECT,
    });
  }

  async findAll() {
    return this.prisma.tag.findMany({
      select: TAG_SELECT,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const tag = await this.prisma.tag.findUnique({
      where: { id },
      select: TAG_SELECT,
    });

    if (!tag) {
      throw new NotFoundException(`Tag ${id} not found`);
    }

    return tag;
  }

  async update(id: string, data: UpdateTagDto) {
    try {
      return await this.prisma.tag.update({
        where: { id },
        data,
        select: TAG_SELECT,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Tag ${id} not found`);
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.tag.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Tag ${id} not found`);
        }
        if (error.code === 'P2003') {
          throw new BadRequestException(
            'Cannot delete Tag because related lawsuits exist',
          );
        }
      }
      throw error;
    }
  }
}
