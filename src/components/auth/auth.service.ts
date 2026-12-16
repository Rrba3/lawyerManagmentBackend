import * as bcrypt from "bcrypt";
import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';

import { PrismaService } from "../../prisma/prisma.service";
import { LoginDto } from "./dto/login.dto";
import { JwtService } from "@nestjs/jwt";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService
    ) { }

    async login(data: LoginDto) {
        const user = await this.prisma.user.findUnique({
            where: {
                email: data.email
            },
            select: {
                id: true,
                name: true,
                email: true,
                passwordHash: true,
                roleId: true,
            }

        })

        if (!user) {
            throw new UnauthorizedException('Invalid email or password');
        }
        const userPassword = user.passwordHash
        const passwordCompare = await bcrypt.compare(data.password, userPassword)

        if (!passwordCompare) {
            throw new UnauthorizedException('Invalid email or password');
        }
        const payload = { id: user.id, name: user.name, email: user.email, role: user.roleId }
        const jwtToken = this.jwtService.signAsync(payload, {
            secret: this.configService.get<string>('JWT_ACCESS_SECRET'),
            expiresIn: '15m'
        }
        )

        return jwtToken

    }

}
