import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateClientTypeDto } from './dto/create-client-type.dto';
import { UpdateClientTypeDto } from './dto/update-client-type.dto';

const CLIENT_TYPE_SELECT = {
  id: true,
  name: true,
  visible_columns: true,
  discount: true,
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class ClientTypesService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateClientTypeDto) {
    try {
      return await this.prisma.clientType.create({
        data: {
          id: data.id,
          name: data.name,
          visible_columns: data.visible_columns,
          discount: data.discount,
        },
        select: CLIENT_TYPE_SELECT,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'ClientType with this id or name already exists',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.clientType.findMany({
      select: CLIENT_TYPE_SELECT,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const clientType = await this.prisma.clientType.findUnique({
      where: { id },
      select: CLIENT_TYPE_SELECT,
    });

    if (!clientType) {
      throw new NotFoundException(`ClientType ${id} not found`);
    }

    return clientType;
  }

  async update(id: string, data: UpdateClientTypeDto) {
    try {
      return await this.prisma.clientType.update({
        where: { id },
        data,
        select: CLIENT_TYPE_SELECT,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`ClientType ${id} not found`);
        }
        if (error.code === 'P2002') {
          throw new ConflictException(
            'ClientType with this name already exists',
          );
        }
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.clientType.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`ClientType ${id} not found`);
      }
      throw error;
    }
  }
}
