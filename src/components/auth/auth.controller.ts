import { Body, Controller, Delete, Get, HttpStatus, Param, ParseIntPipe, Patch, Post, Put, Req, Res, UseGuards } from '@nestjs/common';
import { ApiBody, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { JwtRefreshGuard } from '../../auth/guards/jwt-refresh/jwt-refresh.guard';
import { JwtAccessGuard } from '../../auth/guards/jwt-access/jwt-access.guard';
import { UpdatePasswordDto } from './dto/update-password.dto';


@Controller('auth')
@ApiTags('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    @ApiOperation({ summary: 'login' })
    @ApiBody({ type: LoginDto })
    @ApiResponse({ status: HttpStatus.OK, description: 'sucsses login !' })
    @ApiResponse({
        status: HttpStatus.INTERNAL_SERVER_ERROR,
        description: 'login error !',
    })
    @ApiResponse({ status: HttpStatus.NOT_FOUND, description: 'email or password is invalid' })

    async login(@Body() body: LoginDto) {

        const loggedInUser = await this.authService.login(body)

        return loggedInUser

    }

    @Post('refresh')
    @UseGuards(JwtRefreshGuard)
    async refresh(@Req() req: Request & { user: { id: number } }) {
        return this.authService.refreshTokens(req.user);
    }

    @Patch('update-password')
    @UseGuards(JwtAccessGuard)
    async updatePassword(@Req() req: Request & { user: { id: number } }, @Body() body: UpdatePasswordDto) {
        return this.authService.updatePassword(req.user.id, body)
    }

} 