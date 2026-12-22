import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsInt,
    IsNotEmpty,
    Min,
} from 'class-validator';

export class GetClientDto {
    @ApiProperty({ example: '151235', description: 'Client id' })
    @IsNotEmpty()
    @IsInt()
    @Min(1)
    readonly id: number;


}