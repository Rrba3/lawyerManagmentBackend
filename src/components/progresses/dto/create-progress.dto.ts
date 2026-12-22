import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsDateString,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
} from 'class-validator';

export class CreateProgressDto {
  @ApiProperty({
    example: 'Initial pleading',
    description: 'Name of the progress step',
  })
  @IsNotEmpty()
  @IsString()
  readonly name: string;

  @ApiPropertyOptional({
    example: 'File the initial complaint with the court',
    description: 'Optional description of the progress step',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  readonly description?: string | null;

  @ApiProperty({
    example: 1,
    description: 'Order of the progress step',
  })
  @IsInt()
  readonly order: number;

  @ApiPropertyOptional({
    example: '2026-01-10T00:00:00.000Z',
    description: 'Optional start date',
    nullable: true,
  })
  @IsOptional()
  @IsDateString()
  readonly startDate?: string | null;

  @ApiPropertyOptional({
    example: '2026-02-10T00:00:00.000Z',
    description: 'Optional end date',
    nullable: true,
  })
  @IsOptional()
  @IsDateString()
  readonly endDate?: string | null;

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Status ID',
  })
  @IsNotEmpty()
  @IsString()
  readonly statusId: string;

  @ApiProperty({
    example: '660e8400-e29b-41d4-a716-446655440000',
    description: 'Lawsuit ID',
  })
  @IsNotEmpty()
  @IsString()
  readonly lawsuitId: string;
}
