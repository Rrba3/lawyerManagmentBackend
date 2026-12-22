import { ApiProperty } from '@nestjs/swagger';
import { Prisma } from '@prisma/client';
import { IsDefined, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateClientTypeDto {
  @ApiProperty({
    example: 'corporate',
    description: 'Unique identifier for the client type',
  })
  @IsNotEmpty()
  @IsString()
  readonly id: string;

  @ApiProperty({
    example: 'Corporate',
    description: 'Unique name of the client type',
  })
  @IsNotEmpty()
  @IsString()
  readonly name: string;

  @ApiProperty({
    example: ['name', 'email', 'company_name'],
    description: 'JSON configuration of visible columns',
  })
  @IsDefined()
  @IsNotEmpty()
  readonly visible_columns: Prisma.InputJsonValue;

  @ApiProperty({
    example: 10.5,
    description: 'Discount percentage for this client type',
  })
  @IsNumber()
  @Min(0)
  readonly discount: number;
}
