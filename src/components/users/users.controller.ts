import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Put, Res } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { json } from 'stream/consumers';
import { GetUserDto } from './dto/get-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';


@Controller('users')
@ApiTags('users')
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post()
    @ApiOperation({ summary: 'create user' })
    @ApiBody({ type: CreateUserDto })
    @ApiResponse({ status: HttpStatus.OK, description: 'create user success !' })
    @ApiResponse({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'create user error !',
    })
    @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'invalid token !' })

    async adduser(@Body() body: CreateUserDto) {

        const newUser = await this.usersService.add(body)

        return newUser

    }



    @Get()
    @ApiOperation({ summary: 'get all users' })
    @ApiBody({})
    @ApiResponse({ status: HttpStatus.OK, description: 'get users success !' })
    @ApiResponse({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'get users error !',
    })
    @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'invalid token !' })

    async getusers() {

        const users = await this.usersService.getUsers()

        return users

    }


    @Get('user')
    @ApiOperation({ summary: 'get user by id' })
    @ApiBody({ type: GetUserDto })
    @ApiResponse({ status: HttpStatus.OK, description: 'get user success !' })
    @ApiResponse({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'get user error !',
    })
    @ApiResponse({ status: HttpStatus.UNAUTHORIZED, description: 'invalid token !' })

    async getuser(@Body() body: GetUserDto) {

        const user = await this.usersService.getUserById(body)

        return user

    }


    @Put(':id')
    @ApiOperation({ summary: 'Update user' })
    @ApiResponse({ status: 200, description: 'User updated successfully' })
    @ApiResponse({ status: 404, description: 'User not found' })
    async updateUser(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: UpdateUserDto,
    ) {
        return this.usersService.updateUser(id, body);
    }


    @Delete(':id')
    @ApiOperation({ summary: 'Delete user' })
    @ApiResponse({ status: 200, description: 'User deleted successfully' })
    @ApiResponse({ status: 404, description: 'User not found' })
    async deleteUser(
        @Param('id', ParseIntPipe) id: number,
    ) {
        return this.usersService.deleteUser(id);
    }

} 