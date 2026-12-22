import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateLawsuitDto {
  @ApiProperty({
    example: 'CASE-2026-001',
    description: 'Unique case number for the lawsuit',
  })
  @IsNotEmpty()
  @IsString()
  readonly case_number: string;

  @ApiProperty({
    example: '550e8400-e29b-41d4-a716-446655440000',
    description: 'Lawsuit type ID',
  })
  @IsNotEmpty()
  @IsString()
  readonly lawsuit_type_id: string;

  @ApiPropertyOptional({
    example: '660e8400-e29b-41d4-a716-446655440000',
    description: 'Optional court ID',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  readonly courtId?: string | null;
}
