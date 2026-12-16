import * as bcrypt from "bcrypt";
import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from "../../prisma/prisma.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { GetUserDto } from "./dto/get-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";

@Injectable()
export class UsersService {
    constructor(private readonly prisma: PrismaService
    ) { }

    async add(data: CreateUserDto) {
        const passwordHash = await bcrypt.hash(data.password, 10);

        const user = await this.prisma.user.create({
            data: {
                name: data.name,
                email: data.email,
                passwordHash,
                phone: data.phone,
                nationality: data.nationality,
                country: data.country,
                city: data.city,
                governate: data.governate,
                adress: data.adress,
                postal_code: data.postal_code,
                roleId: data.roleId,
            },
            select: {
                id: true,
                name: true,
                roleId: true,
            },
        });

        return user;
    }


    async getUsers() {
        const users = await this.prisma.user.findMany(
            {
                select: {
                    id: true,
                    name: true,
                    role: true
                }
            }
        )
        return users
    }

    async getUserById(data: GetUserDto) {
        const user = await this.prisma.user.findUnique(
            {
                where: {
                    id: data.id
                },
                select: {
                    id: true,
                    name: true,
                    role: true
                }
            }


        )
        if (!user) {
            throw new NotFoundException(`User ${data.id} not found`);
        }
        return user
    }


    async updateUser(id: number, data: UpdateUserDto) {

        const existingUser = await this.prisma.user.findUnique({
            where: {
                id
            }
        })

        if (!existingUser) {
            throw new NotFoundException(`User ${id} not found`);
        }

        const updatedUser = await this.prisma.user.update({
            where: {
                id
            },
            data,
            select: {
                id: true,
                name: true,
                email: true,
                avatar: true,
                phone: true,
                nationality: true,
                country: true,
                city: true,
                governate: true,
                adress: true,
                postal_code: true,
            },

        }
        )

    }


    async deleteUser(id: number) {
        const deletedUser = await this.prisma.user.delete({
            where:
                { id }
        })
    }

}
