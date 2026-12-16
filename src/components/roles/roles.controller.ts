import { Body, Controller, Get, HttpStatus, Post, Res } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateRoleDto } from './dto/create-role.dto';
import { RolesService } from './roles.service';


@Controller('roles')
@ApiTags('roles')
export class RolesController {
    constructor(private readonly rolesService: RolesService) { }

    @Post('add-role')
    @ApiOperation({ summary: 'create role' })
    @ApiBody({ type: CreateRoleDto })
    @ApiResponse({ status: HttpStatus.OK, description: 'create role success !' })
    @ApiResponse({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'create role error !',
    })
    @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'invalid token !' })

    async addrole(@Body() body: CreateRoleDto) {

        const newrole = await this.rolesService.add(body)

        return newrole

    }



    @Get('')
    @ApiOperation({ summary: 'get roles' })
    @ApiBody({})
    @ApiResponse({ status: HttpStatus.OK, description: 'get roles success !' })
    @ApiResponse({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'get role error !',
    })
    @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'invalid token !' })

    async getRole(@Body() body: CreateRoleDto) {

        const roles = await this.rolesService.getRoles()

        return roles

    }






} 