import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateCourtDto {
  @ApiProperty({
    example: 'Sfax First Instance Court',
    description: 'Unique name of the court',
  })
  @IsNotEmpty()
  @IsString()
  readonly name: string;

  @ApiProperty({
    example: 'Tunisia',
    description: 'Country of the court',
  })
  @IsNotEmpty()
  @IsString()
  readonly country: string;

  @ApiProperty({
    example: 'Sfax',
    description: 'City of the court',
  })
  @IsNotEmpty()
  @IsString()
  readonly city: string;

  @ApiPropertyOptional({
    example: 'Sfax',
    description: 'Optional governorate of the court',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  readonly governate?: string | null;

  @ApiPropertyOptional({
    example: '3000',
    description: 'Optional postal code of the court',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  readonly postal_code?: string | null;

  @ApiPropertyOptional({
    example: 'Avenue Habib Bourguiba',
    description: 'Optional address of the court',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  readonly address?: string | null;

  @ApiPropertyOptional({
    example: '+21674200000',
    description: 'Optional unique phone number of the court',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  readonly phone?: string | null;

  @ApiPropertyOptional({
    example: 'contact@court.tn',
    description: 'Optional unique email of the court',
    nullable: true,
  })
  @IsOptional()
  @IsString()
  readonly email?: string | null;
}
