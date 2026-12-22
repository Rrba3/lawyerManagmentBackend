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
import { SectorsService } from './sectors.service';
import { CreateSectorDto } from './dto/create-sector.dto';
import { UpdateSectorDto } from './dto/update-sector.dto';

@Controller('sectors')
@ApiTags('sectors')
export class SectorsController {
  constructor(private readonly sectorsService: SectorsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a sector' })
  @ApiBody({ type: CreateSectorDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Sector created successfully',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Sector with this id, name, or code already exists',
  })
  create(@Body() createSectorDto: CreateSectorDto) {
    return this.sectorsService.create(createSectorDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all sectors' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Sectors retrieved successfully',
  })
  findAll() {
    return this.sectorsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a sector by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Sector retrieved successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Sector not found',
  })
  findOne(@Param('id') id: string) {
    return this.sectorsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a sector' })
  @ApiBody({ type: UpdateSectorDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Sector updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Sector not found',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Sector with this name or code already exists',
  })
  update(@Param('id') id: string, @Body() updateSectorDto: UpdateSectorDto) {
    return this.sectorsService.update(id, updateSectorDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a sector' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Sector deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Sector not found',
  })
  remove(@Param('id') id: string) {
    return this.sectorsService.remove(id);
  }
}
