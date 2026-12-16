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

export class LoginDto {

    @ApiProperty({ example: 'john@example.com', description: 'User email' })
    @IsEmail()
    @IsNotEmpty()
    readonly email: string;

    @ApiProperty({
        example: 'StrongPassword123!',
        description: 'User password',
    })
    @IsString()
    @IsNotEmpty()
    @MinLength(8)
    readonly password: string;

}