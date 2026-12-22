import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateAttachmentDto {
  @ApiProperty({
    example: 'contract',
    description: 'Name of the attachment',
  })
  @IsNotEmpty()
  @IsString()
  readonly name: string;

  @ApiProperty({
    example: 'pdf',
    description: 'File extension of the attachment',
  })
  @IsNotEmpty()
  @IsString()
  readonly extension: string;

  @ApiProperty({
    example: 'uploads/lawsuits/550e8400e29b41d4a716446655440000/contract.pdf',
    description: 'Storage path of the attachment',
  })
  @IsNotEmpty()
  @IsString()
  readonly path: string;

  @ApiProperty({
    example: '660e8400-e29b-41d4-a716-446655440000',
    description: 'Lawsuit ID',
  })
  @IsNotEmpty()
  @IsString()
  readonly lawsuitId: string;
}
