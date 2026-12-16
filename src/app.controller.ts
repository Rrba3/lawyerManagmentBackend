import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService,
  ) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('test-db')
  async testDb(): Promise<{ connected: boolean; usersCount: number }> {
    const usersCount = await this.prisma.user.count();
    return {
      connected: true,
      usersCount,
    };
  }
}
