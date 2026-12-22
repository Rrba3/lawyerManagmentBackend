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
import { LawsuitsService } from './lawsuits.service';
import { CreateLawsuitDto } from './dto/create-lawsuit.dto';
import { UpdateLawsuitDto } from './dto/update-lawsuit.dto';

@Controller('lawsuits')
@ApiTags('lawsuits')
export class LawsuitsController {
  constructor(private readonly lawsuitsService: LawsuitsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a lawsuit' })
  @ApiBody({ type: CreateLawsuitDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Lawsuit created successfully',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid lawsuit_type_id or courtId reference',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Lawsuit with this case_number already exists',
  })
  create(@Body() createLawsuitDto: CreateLawsuitDto) {
    return this.lawsuitsService.create(createLawsuitDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all lawsuits' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lawsuits retrieved successfully',
  })
  findAll() {
    return this.lawsuitsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a lawsuit by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lawsuit retrieved successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Lawsuit not found',
  })
  findOne(@Param('id') id: string) {
    return this.lawsuitsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a lawsuit' })
  @ApiBody({ type: UpdateLawsuitDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lawsuit updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Invalid lawsuit_type_id or courtId reference',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Lawsuit not found',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Lawsuit with this case_number already exists',
  })
  update(@Param('id') id: string, @Body() updateLawsuitDto: UpdateLawsuitDto) {
    return this.lawsuitsService.update(id, updateLawsuitDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a lawsuit' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Lawsuit deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Cannot delete Lawsuit because related records exist',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Lawsuit not found',
  })
  remove(@Param('id') id: string) {
    return this.lawsuitsService.remove(id);
  }
}
