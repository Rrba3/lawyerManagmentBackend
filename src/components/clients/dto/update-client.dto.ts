import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsBoolean,
    IsEmail,
    IsInt,
    IsOptional,
    IsString,
    IsUrl
} from 'class-validator';

export class UpdateClientDto {



    @ApiProperty({ example: 'John Doe', description: 'Client name' })
    @IsOptional()
    @IsString()
    readonly name: string;

    @ApiProperty({ example: 'john@example.com', description: 'Client email' })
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

    @ApiPropertyOptional({ example: 1, description: 'Client role ID' })
    @IsOptional()
    @IsInt()
    readonly roleId?: number;
}