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
import { ProgressesService } from './progresses.service';
import { CreateProgressDto } from './dto/create-progress.dto';
import { UpdateProgressDto } from './dto/update-progress.dto';

@Controller('progresses')
@ApiTags('progresses')
export class ProgressesController {
  constructor(private readonly progressesService: ProgressesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a progress step' })
  @ApiBody({ type: CreateProgressDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Progress created successfully',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid statusId or lawsuitId reference',
  })
  create(@Body() createProgressDto: CreateProgressDto) {
    return this.progressesService.create(createProgressDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all progress steps' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Progress retrieved successfully',
  })
  findAll() {
    return this.progressesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a progress step by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Progress retrieved successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Progress not found',
  })
  findOne(@Param('id') id: string) {
    return this.progressesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a progress step' })
  @ApiBody({ type: UpdateProgressDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Progress updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid statusId or lawsuitId reference',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Progress not found',
  })
  update(
    @Param('id') id: string,
    @Body() updateProgressDto: UpdateProgressDto,
  ) {
    return this.progressesService.update(id, updateProgressDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a progress step' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Progress deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Progress not found',
  })
  remove(@Param('id') id: string) {
    return this.progressesService.remove(id);
  }
}
