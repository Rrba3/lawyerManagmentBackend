import { Module } from '@nestjs/common';
import { ProgressesController } from './progresses.controller';
import { ProgressesService } from './progresses.service';

@Module({
  controllers: [ProgressesController],
  providers: [ProgressesService],
})
export class ProgressesModule {}
