
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsEmail,
    IsInt,
    IsNotEmpty,
    IsNumber,
    IsOptional,
    IsString,
} from 'class-validator';

export class CreateClientDto {
    @ApiProperty({ example: 'John Doe', description: 'Client name' })
    @IsNotEmpty()
    @IsString()
    readonly name: string;

    @ApiProperty({ example: 'john@example.com', description: 'Client email' })
    @IsEmail()
    readonly email: string;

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

    @ApiPropertyOptional({ example: '123456789', description: 'Tax identification number' })
    @IsOptional()
    @IsString()
    readonly tax_identification_number?: string;

    @ApiPropertyOptional({ example: 'ABC Company', description: 'Company name' })
    @IsOptional()
    @IsString()
    readonly company_name?: string;

    @ApiProperty({ example: 5000, description: 'Maximum unpaid amount' })
    @IsNumber()
    readonly max_unpaid_money: number;

    @ApiPropertyOptional({ example: 1000, description: 'Initial unpaid amount' })
    @IsOptional()
    @IsNumber()
    readonly initial_unpaid_money?: number;

    @ApiProperty({ example: '1', description: 'Client type ID' })
    @IsNotEmpty()
    @IsString()
    readonly client_type_id: string;

    @ApiPropertyOptional({ example: '1', description: 'Sector ID' })
    @IsOptional()
    @IsString()
    readonly sectorId?: string;

    @ApiProperty({ example: 1, description: 'Associated user ID' })
    @IsInt()
    readonly userId: number;
}
