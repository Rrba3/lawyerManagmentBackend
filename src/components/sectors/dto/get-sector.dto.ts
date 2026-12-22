import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GetSectorDto {
  @ApiProperty({
    example: 'finance',
    description: 'Sector ID',
  })
  @IsNotEmpty()
  @IsString()
  readonly id: string;
}
