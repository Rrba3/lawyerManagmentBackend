import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Put, Res } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ClientsService } from './clients.service';
import { json } from 'stream/consumers';
import { CreateClientDto } from './dto/create-client.dto';
import { GetClientDto } from './dto/get-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';


@Controller('clients')
@ApiTags('clients')
export class ClientsController {
    constructor(private readonly clientsService: ClientsService) { }

    @Post()
    @ApiOperation({ summary: 'create user' })
    @ApiBody({ type: CreateClientDto })
    @ApiResponse({ status: HttpStatus.OK, description: 'create Client success !' })
    @ApiResponse({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'create Client error !',
    })
    @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'invalid token !' })

    async addClient(@Body() body: CreateClientDto) {

        const newClient = await this.clientsService.add(body)

        return newClient

    }



    @Get()
    @ApiOperation({ summary: 'get all clients' })
    @ApiBody({})
    @ApiResponse({ status: HttpStatus.OK, description: 'get clients success !' })
    @ApiResponse({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'get clients error !',
    })
    @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'invalid token !' })

    async getclients() {

        const clients = await this.clientsService.getClients()

        return clients

    }


    @Get('client')
    @ApiOperation({ summary: 'get Client by id' })
    @ApiBody({ type: GetClientDto })
    @ApiResponse({ status: HttpStatus.OK, description: 'get Client success !' })
    @ApiResponse({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'get Client error !',
    })
    @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'invalid token !' })

    async getClient(@Body() body: GetClientDto) {

        const Client = await this.clientsService.getClientById(body)

        return Client

    }


    @Put(':id')
    @ApiOperation({ summary: 'Update Client' })
    @ApiResponse({ status: 200, description: 'Client updated successfully' })
    @ApiResponse({ status: 404, description: 'Client not found' })
    async updateClient(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: UpdateClientDto,
    ) {
        return this.clientsService.updateClient(id, body);
    }


    @Delete(':id')
    @ApiOperation({ summary: 'Delete Client' })
    @ApiResponse({ status: 200, description: 'Client deleted successfully' })
    @ApiResponse({ status: 404, description: 'Client not found' })
    async deleteClient(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.clientsService.deleteClient(id);
    }

} 