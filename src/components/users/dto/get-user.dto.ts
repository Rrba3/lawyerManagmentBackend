import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
    IsInt,
    IsNotEmpty,
    Min,
} from 'class-validator';

export class GetUserDto {
    @ApiProperty({ example: '151235', description: 'User id' })
    @IsNotEmpty()
    @IsInt()
    @Min(1)
    readonly id: number;


}