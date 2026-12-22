import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateSectorDto } from './create-sector.dto';

export class UpdateSectorDto extends PartialType(
  OmitType(CreateSectorDto, ['id'] as const),
) {}
