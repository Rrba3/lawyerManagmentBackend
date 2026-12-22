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
import { LawSuitTypesService } from './law-suit-types.service';
import { CreateLawSuitTypeDto } from './dto/create-law-suit-type.dto';
import { UpdateLawSuitTypeDto } from './dto/update-law-suit-type.dto';

@Controller('lawsuit-types')
@ApiTags('lawsuit-types')
export class LawSuitTypesController {
  constructor(private readonly lawSuitTypesService: LawSuitTypesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a lawsuit type' })
  @ApiBody({ type: CreateLawSuitTypeDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Lawsuit type created successfully',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Lawsuit type with this name already exists',
  })
  create(@Body() createLawSuitTypeDto: CreateLawSuitTypeDto) {
    return this.lawSuitTypesService.create(createLawSuitTypeDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all lawsuit types' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lawsuit types retrieved successfully',
  })
  findAll() {
    return this.lawSuitTypesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a lawsuit type by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lawsuit type retrieved successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Lawsuit type not found',
  })
  findOne(@Param('id') id: string) {
    return this.lawSuitTypesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a lawsuit type' })
  @ApiBody({ type: UpdateLawSuitTypeDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lawsuit type updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Lawsuit type not found',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Lawsuit type with this name already exists',
  })
  update(
    @Param('id') id: string,
    @Body() updateLawSuitTypeDto: UpdateLawSuitTypeDto,
  ) {
    return this.lawSuitTypesService.update(id, updateLawSuitTypeDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a lawsuit type' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lawsuit type deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Cannot delete LawsuitType because related lawsuits exist',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Lawsuit type not found',
  })
  remove(@Param('id') id: string) {
    return this.lawSuitTypesService.remove(id);
  }
}
