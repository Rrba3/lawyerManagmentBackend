import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTagDto {
  @ApiProperty({
    example: 'Urgent',
    description: 'Name of the tag',
  })
  @IsNotEmpty()
  @IsString()
  readonly name: string;

  @ApiProperty({
    example: '#EF4444',
    description: 'Color associated with the tag',
  })
  @IsNotEmpty()
  @IsString()
  readonly color: string;
}
