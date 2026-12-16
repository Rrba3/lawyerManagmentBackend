import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsBoolean,
    IsEmail,
    IsInt,
    IsNotEmpty,
    IsOptional,
    IsString,
    IsUrl,
    Min,
    MinLength,
} from 'class-validator';

export class UpdateUserDto {



    @ApiProperty({ example: 'John Doe', description: 'User name' })
    @IsOptional()
    @IsString()
    readonly name: string;

    @ApiProperty({ example: 'john@example.com', description: 'User email' })
    @IsEmail()
    @IsOptional()
    readonly email: string;


    @ApiPropertyOptional({ example: 'https://example.com/avatar.png' })
    @IsOptional()
    @IsUrl()
    readonly avatar?: string;

    @ApiProperty({ example: '+21612345678' })
    @IsOptional()
    @IsString()
    readonly phone: string;

    @ApiProperty({ example: 'Tunisian' })
    @IsOptional()
    @IsString()
    readonly nationality: string;

    @ApiProperty({ example: 'Tunisia' })
    @IsOptional()
    @IsString()
    readonly country: string;

    @ApiProperty({ example: 'Sfax' })
    @IsOptional()
    @IsString()
    readonly city: string;

    @ApiProperty({ example: 'Sfax' })
    @IsOptional()
    @IsString()
    readonly governate: string;

    @ApiProperty({ example: '123 Avenue Habib Bourguiba' })
    @IsOptional()
    @IsString()
    readonly adress: string;

    @ApiProperty({ example: '3000' })
    @IsOptional()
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