import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateCourtDto } from './dto/create-court.dto';
import { UpdateCourtDto } from './dto/update-court.dto';

const COURT_SELECT = {
  id: true,
  name: true,
  country: true,
  city: true,
  governate: true,
  postal_code: true,
  address: true,
  phone: true,
  email: true,
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class CourtsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateCourtDto) {
    try {
      return await this.prisma.court.create({
        data: {
          name: data.name,
          country: data.country,
          city: data.city,
          governate: data.governate,
          postal_code: data.postal_code,
          address: data.address,
          phone: data.phone,
          email: data.email,
        },
        select: COURT_SELECT,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Court with this name, phone, or email already exists',
        );
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.court.findMany({
      select: COURT_SELECT,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const court = await this.prisma.court.findUnique({
      where: { id },
      select: COURT_SELECT,
    });

    if (!court) {
      throw new NotFoundException(`Court ${id} not found`);
    }

    return court;
  }

  async update(id: string, data: UpdateCourtDto) {
    try {
      return await this.prisma.court.update({
        where: { id },
        data,
        select: COURT_SELECT,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Court ${id} not found`);
        }
        if (error.code === 'P2002') {
          throw new ConflictException(
            'Court with this name, phone, or email already exists',
          );
        }
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.court.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Court ${id} not found`);
        }
        if (error.code === 'P2003') {
          throw new BadRequestException(
            'Cannot delete Court because related lawsuits exist',
          );
        }
      }
      throw error;
    }
  }
}
