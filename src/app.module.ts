import { Module } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { PrismaExceptionFilter } from './prisma/prisma-exception.filter';
import { UsersModule } from './components/users/users.module';
import { ClientTypesModule } from './components/client-types/client-types.module';
import { SectorsModule } from './components/sectors/sectors.module';
import { LawsuitsModule } from './components/lawsuits/lawsuits.module';
import { RolesModule } from './components/roles/roles.module';
import { LawSuitTypesModule } from './components/law-suit-types/law-suit-types.module';
import { TagsModule } from './components/tags/tags.module';
import { ProgressesModule } from './components/progresses/progresses.module';
import { StatusesModule } from './components/statuses/statuses.module';
import { AttachmentsModule } from './components/attachments/attachments.module';
import { CourtsModule } from './components/courts/courts.module';
import { AuthModule } from './components/auth/auth.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [PrismaModule, UsersModule, ClientTypesModule, SectorsModule, LawsuitsModule, LawSuitTypesModule, TagsModule, ProgressesModule, StatusesModule, AttachmentsModule, CourtsModule, RolesModule, AuthModule, ConfigModule.forRoot({
    isGlobal: true,
  }),
    AuthModule,],
  controllers: [AppController],
  providers: [
    AppService,
    PrismaExceptionFilter,
    {
      provide: APP_FILTER,
      useExisting: PrismaExceptionFilter,
    },
  ],
})
export class AppModule { }
