import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsBoolean,
    IsEmail,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUrl,
    MinLength,
} from 'class-validator';

export class CreateUserDto {
    @ApiProperty({ example: 'John Doe', description: 'User name' })
    @IsNotEmpty()
    @IsString()
    readonly name: string;

    @ApiProperty({ example: 'john@example.com', description: 'User email' })
    @IsEmail()
    readonly email: string;

    @ApiProperty({
        example: 'StrongPassword123!',
        description: 'User password',
    })
    @IsString()
    @MinLength(8)
    readonly password: string;

    @ApiPropertyOptional({ example: 'https://example.com/avatar.png' })
    @IsOptional()
    @IsUrl()
    readonly avatar?: string;

    @ApiProperty({ example: '+21612345678' })
    @IsNotEmpty()
    @IsString()
    readonly phone: string;

    @ApiProperty({ example: 'Tunisian' })
    @IsNotEmpty()
    @IsString()
    readonly nationality: string;

    @ApiProperty({ example: 'Tunisia' })
    @IsNotEmpty()
    @IsString()
    readonly country: string;

    @ApiProperty({ example: 'Sfax' })
    @IsNotEmpty()
    @IsString()
    readonly city: string;

    @ApiProperty({ example: 'Sfax' })
    @IsNotEmpty()
    @IsString()
    readonly governate: string;

    @ApiProperty({ example: '123 Avenue Habib Bourguiba' })
    @IsNotEmpty()
    @IsString()
    readonly adress: string;

    @ApiProperty({ example: '3000' })
    @IsNotEmpty()
    @IsString()
    readonly postal_code: string;

    @ApiPropertyOptional({ example: false, default: false })
    @IsOptional()
    @IsBoolean()
    readonly is_admin?: boolean;

    @ApiPropertyOptional({ example: 1, description: 'User role ID' })
    @IsOptional()
    @IsInt()
    readonly roleId?: number;
}