import * as bcrypt from "bcrypt";
import { Injectable } from '@nestjs/common';

import { PrismaService } from "../../prisma/prisma.service";
import { CreateRoleDto } from "./dto/create-role.dto";

@Injectable()
export class RolesService {
    constructor(private readonly prisma: PrismaService
    ) { }

    async add(data: CreateRoleDto) {

        const user = await this.prisma.role.create({
            data: {
                name: data.name,
                permissions: data.permissions

            },
            select: {
                id: true,
                name: true,
            },
        });

        return user;
    }


    async getRoles() {
        const roles = await this.prisma.role.findMany(
            {
                select: {
                    id: true,
                    name: true,
                    permissions: true
                }
            }
        )
        return roles
    }
}
