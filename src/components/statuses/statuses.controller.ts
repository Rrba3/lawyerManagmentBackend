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
import { StatusesService } from './statuses.service';
import { CreateStatusDto } from './dto/create-status.dto';
import { UpdateStatusDto } from './dto/update-status.dto';

@Controller('statuses')
@ApiTags('statuses')
export class StatusesController {
  constructor(private readonly statusesService: StatusesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a status' })
  @ApiBody({ type: CreateStatusDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Status created successfully',
  })
  create(@Body() createStatusDto: CreateStatusDto) {
    return this.statusesService.create(createStatusDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all statuses' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Statuses retrieved successfully',
  })
  findAll() {
    return this.statusesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a status by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Status retrieved successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Status not found',
  })
  findOne(@Param('id') id: string) {
    return this.statusesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a status' })
  @ApiBody({ type: UpdateStatusDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Status updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Status not found',
  })
  update(@Param('id') id: string, @Body() updateStatusDto: UpdateStatusDto) {
    return this.statusesService.update(id, updateStatusDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a status' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Status deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Cannot delete Status because related progresses exist',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Status not found',
  })
  remove(@Param('id') id: string) {
    return this.statusesService.remove(id);
  }
}
