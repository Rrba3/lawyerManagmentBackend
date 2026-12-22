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
import { CourtsService } from './courts.service';
import { CreateCourtDto } from './dto/create-court.dto';
import { UpdateCourtDto } from './dto/update-court.dto';

@Controller('courts')
@ApiTags('courts')
export class CourtsController {
  constructor(private readonly courtsService: CourtsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a court' })
  @ApiBody({ type: CreateCourtDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Court created successfully',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Court with this name, phone, or email already exists',
  })
  create(@Body() createCourtDto: CreateCourtDto) {
    return this.courtsService.create(createCourtDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all courts' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Courts retrieved successfully',
  })
  findAll() {
    return this.courtsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a court by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Court retrieved successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Court not found',
  })
  findOne(@Param('id') id: string) {
    return this.courtsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a court' })
  @ApiBody({ type: UpdateCourtDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Court updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Court not found',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Court with this name, phone, or email already exists',
  })
  update(@Param('id') id: string, @Body() updateCourtDto: UpdateCourtDto) {
    return this.courtsService.update(id, updateCourtDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a court' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Court deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Cannot delete Court because related lawsuits exist',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Court not found',
  })
  remove(@Param('id') id: string) {
    return this.courtsService.remove(id);
  }
}
