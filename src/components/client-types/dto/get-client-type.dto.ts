import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class GetClientTypeDto {
  @ApiProperty({
    example: 'corporate',
    description: 'Client type ID',
  })
  @IsNotEmpty()
  @IsString()
  readonly id: string;
}
