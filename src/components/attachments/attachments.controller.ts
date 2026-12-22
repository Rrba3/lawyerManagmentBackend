import {
  Body,
  Controller,
  Delete,
  Get,
  HttpStatus,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AttachmentsService } from './attachments.service';
import { CreateAttachmentDto } from './dto/create-attachment.dto';
import { UpdateAttachmentDto } from './dto/update-attachment.dto';

@Controller('attachments')
@ApiTags('attachments')
export class AttachmentsController {
  constructor(private readonly attachmentsService: AttachmentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create an attachment' })
  @ApiBody({ type: CreateAttachmentDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Attachment created successfully',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid lawsuitId reference',
  })
  create(@Body() createAttachmentDto: CreateAttachmentDto) {
    return this.attachmentsService.create(createAttachmentDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all attachments' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Attachments retrieved successfully',
  })
  findAll() {
    return this.attachmentsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an attachment by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Attachment retrieved successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Attachment not found',
  })
  findOne(@Param('id') id: string) {
    return this.attachmentsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an attachment' })
  @ApiBody({ type: UpdateAttachmentDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Attachment updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid lawsuitId reference',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Attachment not found',
  })
  update(
    @Param('id') id: string,
    @Body() updateAttachmentDto: UpdateAttachmentDto,
  ) {
    return this.attachmentsService.update(id, updateAttachmentDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an attachment' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Attachment deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Attachment not found',
  })
  remove(@Param('id') id: string) {
    return this.attachmentsService.remove(id);
  }
}
