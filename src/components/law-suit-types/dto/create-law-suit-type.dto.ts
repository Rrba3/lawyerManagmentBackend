import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateLawSuitTypeDto {
  @ApiProperty({
    example: 'Civil',
    description: 'Unique name of the lawsuit type',
  })
  @IsNotEmpty()
  @IsString()
  readonly name: string;

  @ApiProperty({
    example: '#1D4ED8',
    description: 'Color associated with the lawsuit type',
  })
  @IsNotEmpty()
  @IsString()
  readonly color: string;
}
