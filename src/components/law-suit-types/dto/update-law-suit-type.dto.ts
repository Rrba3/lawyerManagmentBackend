import { PartialType } from '@nestjs/swagger';
import { CreateLawSuitTypeDto } from './create-law-suit-type.dto';

export class UpdateLawSuitTypeDto extends PartialType(CreateLawSuitTypeDto) {}
