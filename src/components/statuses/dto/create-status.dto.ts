import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateStatusDto {
  @ApiProperty({
    example: 'Pending',
    description: 'Name of the status',
  })
  @IsNotEmpty()
  @IsString()
  readonly name: string;

  @ApiProperty({
    example: '#F59E0B',
    description: 'Color associated with the status',
  })
  @IsNotEmpty()
  @IsString()
  readonly color: string;
}
