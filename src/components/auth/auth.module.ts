import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { JwtAccessStrategy } from '../../auth/strategies/jwt-access.strategy/jwt-access.strategy';
import { JwtRefreshStrategy } from '../../auth/strategies/jwt-refresh.strategy/jwt-refresh.strategy';
import { PrismaModule } from '../../prisma/prisma.module';
import { PassportModule } from '@nestjs/passport';
import { JwtAccessGuard } from '../../auth/guards/jwt-access/jwt-access.guard';
import { JwtRefreshGuard } from '../../auth/guards/jwt-refresh/jwt-refresh.guard';

@Module({
    imports: [PassportModule,
        ConfigModule,
        JwtModule.register({}),
        PrismaModule,],
    controllers: [AuthController],
    providers: [AuthService,
        JwtAccessStrategy,
        JwtRefreshStrategy,
        JwtAccessGuard,
        JwtRefreshGuard,],
})
export class AuthModule { }