import { Injectable, NotFoundException } from '@nestjs/common';

import { PrismaService } from "../../prisma/prisma.service";
import { CreateClientDto } from "./dto/create-client.dto";
import { GetClientDto } from "./dto/get-client.dto";
import { UpdateClientDto } from "./dto/update-client.dto";

@Injectable()
export class ClientsService {
    constructor(private readonly prisma: PrismaService
    ) { }

    async add(data: CreateClientDto) {

        const client = await this.prisma.client.create({
            data: {
                name: data.name,
                email: data.email,
                phone: data.phone,
                nationality: data.nationality,
                country: data.country,
                city: data.city,
                governate: data.governate,
                adress: data.adress,
                postal_code: data.postal_code,
                tax_identification_number: data.tax_identification_number,
                company_name: data.company_name,
                max_unpaid_money: data.max_unpaid_money,
                initial_unpaid_money: data.initial_unpaid_money,
                client_type_id: data.client_type_id,
                sectorId: data.sectorId,
                userId: data.userId,
            },
            select: {
                id: true,
                name: true,
                email: true,
                phone: true
            },
        });

        return client;
    }


    async getClients() {
        const clients = await this.prisma.client.findMany(
            {
                select: {
                    id: true,
                    name: true,
                    email: true,
                    phone: true,
                    user: {
                        select: {
                            name: true
                        }
                    }
                }
            }
        )
        return clients
    }

    async getClientById(data: GetClientDto) {
        const client = await this.prisma.client.findUnique(
            {
                where: {
                    id: data.id
                },
                select: {
                    id: true,

                }
            }


        )
        if (!client) {
            throw new NotFoundException(`Client ${data.id} not found`);
        }
        return client
    }


    async updateClient(id: number, data: UpdateClientDto) {

        const existingClient = await this.prisma.client.findUnique({
            where: {
                id
            }
        })

        if (!existingClient) {
            throw new NotFoundException(`Client ${id} not found`);
        }

        const updatedClient = await this.prisma.client.update({
            where: {
                id
            },
            data,
            select: {
                id: true,
                name: true,
                email: true
            },

        }
        )
        return updatedClient

    }


    async deleteClient(id: number) {
        const deletedClient = await this.prisma.client.delete({
            where:
                { id }
        })
    }

}
