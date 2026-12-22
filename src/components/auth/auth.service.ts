import * as bcrypt from "bcrypt";
import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';

import { PrismaService } from "../../prisma/prisma.service";
import { LoginDto } from "./dto/login.dto";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";
import { UpdatePasswordDto } from "./dto/update-password.dto";

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService
    ) { }


    async getUser(loggedInUser: any) {
        const user = await this.prisma.user.findUnique({
            where: {
                email: loggedInUser.email
            },
            select: {
                id: true,
                name: true,
                email: true,
                passwordHash: true,
                roleId: true,
            }

        })
        return user
    }


    async generateTokens(user: {
        id: number;
        name: string;
        email: string;
        roleId: number | null;
    }) {
        const payload = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.roleId,
        };

        const access_token = await this.jwtService.signAsync(payload, {
            secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
            expiresIn: '15m',
        });

        const refresh_token = await this.jwtService.signAsync(payload, {
            secret: this.configService.get<string>('JWT_REFRESH_SECRET'),
            expiresIn: '7d',
        });

        return {
            access_token,
            refresh_token,
        };
    }



    async login(data: LoginDto) {
        const user = await this.getUser(data)

        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }
        const userPassword = user.passwordHash
        const passwordCompare = await bcrypt.compare(data.password, userPassword)

        if (!passwordCompare) {
            throw new UnauthorizedException('Invalid email or password');
        }
        const tokens = await this.generateTokens(user);

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            roleId: user.roleId,
            ...tokens,
        };

    }

    async refreshTokens(payload: { id: number }) {
        const user = await this.prisma.user.findUnique({
            where: {
                id: payload.id,
            },
            select: {
                id: true,
                name: true,
                email: true,
                roleId: true,
            },
        });

        if (!user) {
            throw new UnauthorizedException('User not found');
        }

        const tokens = await this.generateTokens(user);

        return {
            ...user,
            ...tokens,
        };
    }


    async updatePassword(userId: number, data: UpdatePasswordDto) {
        const user = await this.getUser(data)
        const hashedPassword = await bcrypt.hash(data.newPassword, 10);

        const updatedUserpassword = await this.prisma.user.update({
            where: { id: user?.id },
            data: {
                passwordHash: hashedPassword,
            },

        })
        return {
            message: 'Password updated successfully',
        };

    }

}
