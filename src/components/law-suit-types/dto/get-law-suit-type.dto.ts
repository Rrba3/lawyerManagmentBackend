import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GetLawSuitTypeDto {
  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Lawsuit type ID',
  })
  @IsNotEmpty()
  @IsString()
  readonly id: string;
}
