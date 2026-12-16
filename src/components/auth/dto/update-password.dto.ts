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

export class UpdatePasswordDto {



    @ApiPropertyOptional({
        example: 'StrongPassword123!',
        description: 'User password',
    })
    @IsString()

    readonly currentPassword: string;

    @ApiProperty({
        example: 'StrongPassword123!',
        description: 'User password',
    })
    @IsString()
    @IsNotEmpty()
    readonly newPassword: string;

}