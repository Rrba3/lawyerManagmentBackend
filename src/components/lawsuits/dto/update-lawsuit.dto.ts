import { PartialType } from '@nestjs/swagger';
import { CreateLawsuitDto } from './create-lawsuit.dto';

export class UpdateLawsuitDto extends PartialType(CreateLawsuitDto) {}
