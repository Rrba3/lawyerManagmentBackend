import { ApiProperty } from '@nestjs/swagger';
import { Permission } from '@prisma/client';
import { IsArray, IsEnum, IsNotEmpty, IsString } from 'class-validator';

export class CreateRoleDto {
    @ApiProperty({
        example: 'Admin',
        description: 'Role name',
    })
    @IsNotEmpty()
    @IsString()
    readonly name: string;

    @ApiProperty({
        example: ['CREATE_CLIENT', 'READ_CLIENT'],
        description: 'Permissions assigned to this role',
        isArray: true,
        enum: Permission,
    })
    @IsArray()
    @IsEnum(Permission, { each: true })
    readonly permissions: Permission[];
}