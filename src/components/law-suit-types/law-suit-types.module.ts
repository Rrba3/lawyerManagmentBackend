import { Module } from '@nestjs/common';
import { LawSuitTypesController } from './law-suit-types.controller';
import { LawSuitTypesService } from './law-suit-types.service';

@Module({
  controllers: [LawSuitTypesController],
  providers: [LawSuitTypesService],
})
export class LawSuitTypesModule {}
