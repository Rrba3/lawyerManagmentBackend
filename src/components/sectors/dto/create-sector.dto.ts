import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateSectorDto {
  @ApiProperty({
    example: 'finance',
    description: 'Unique identifier for the sector',
  })
  @IsNotEmpty()
  @IsString()
  readonly id: string;

  @ApiProperty({
    example: 'Finance',
    description: 'Unique name of the sector',
  })
  @IsNotEmpty()
  @IsString()
  readonly name: string;

  @ApiProperty({
    example: 'FIN',
    description: 'Unique code of the sector',
  })
  @IsNotEmpty()
  @IsString()
  readonly code: string;
}
