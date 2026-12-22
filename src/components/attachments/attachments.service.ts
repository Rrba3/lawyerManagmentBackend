import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../../prisma/prisma.service';
import { CreateAttachmentDto } from './dto/create-attachment.dto';
import { UpdateAttachmentDto } from './dto/update-attachment.dto';

const ATTACHMENT_SELECT = {
  id: true,
  name: true,
  extension: true,
  path: true,
  lawsuitId: true,
  lawsuit: {
    select: {
      id: true,
      case_number: true,
    },
  },
  createdAt: true,
  updatedAt: true,
} as const;

@Injectable()
export class AttachmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateAttachmentDto) {
    try {
      return await this.prisma.attachments.create({
        data: {
          name: data.name,
          extension: data.extension,
          path: data.path,
          lawsuitId: data.lawsuitId,
        },
        select: ATTACHMENT_SELECT,
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2003'
      ) {
        throw new BadRequestException('Invalid lawsuitId reference');
      }
      throw error;
    }
  }

  async findAll() {
    return this.prisma.attachments.findMany({
      select: ATTACHMENT_SELECT,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const attachment = await this.prisma.attachments.findUnique({
      where: { id },
      select: ATTACHMENT_SELECT,
    });

    if (!attachment) {
      throw new NotFoundException(`Attachment ${id} not found`);
    }

    return attachment;
  }

  async update(id: string, data: UpdateAttachmentDto) {
    try {
      return await this.prisma.attachments.update({
        where: { id },
        data,
        select: ATTACHMENT_SELECT,
      });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === 'P2025') {
          throw new NotFoundException(`Attachment ${id} not found`);
        }
        if (error.code === 'P2003') {
          throw new BadRequestException('Invalid lawsuitId reference');
        }
      }
      throw error;
    }
  }

  async remove(id: string) {
    try {
      return await this.prisma.attachments.delete({
        where: { id },
        select: { id: true },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Attachment ${id} not found`);
      }
      throw error;
    }
  }
}
