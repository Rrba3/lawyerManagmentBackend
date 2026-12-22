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
import { ClientTypesService } from './client-types.service';
import { CreateClientTypeDto } from './dto/create-client-type.dto';
import { UpdateClientTypeDto } from './dto/update-client-type.dto';

@Controller('client-types')
@ApiTags('client-types')
export class ClientTypesController {
  constructor(private readonly clientTypesService: ClientTypesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a client type' })
  @ApiBody({ type: CreateClientTypeDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: 'Client type created successfully',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Client type with this id or name already exists',
  })
  create(@Body() createClientTypeDto: CreateClientTypeDto) {
    return this.clientTypesService.create(createClientTypeDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all client types' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Client types retrieved successfully',
  })
  findAll() {
    return this.clientTypesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a client type by ID' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Client type retrieved successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Client type not found',
  })
  findOne(@Param('id') id: string) {
    return this.clientTypesService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a client type' })
  @ApiBody({ type: UpdateClientTypeDto })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Client type updated successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Client type not found',
  })
  @ApiResponse({
    status: HttpStatus.CONFLICT,
    description: 'Client type with this name already exists',
  })
  update(
    @Param('id') id: string,
    @Body() updateClientTypeDto: UpdateClientTypeDto,
  ) {
    return this.clientTypesService.update(id, updateClientTypeDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a client type' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Client type deleted successfully',
  })
  @ApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Client type not found',
  })
  remove(@Param('id') id: string) {
    return this.clientTypesService.remove(id);
  }
}
