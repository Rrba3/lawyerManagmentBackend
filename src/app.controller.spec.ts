import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma/prisma.service';

describe('AppController', () => {
  let appController: AppController;
  let prismaService: { user: { count: jest.Mock } };

  beforeEach(async () => {
    prismaService = {
      user: {
        count: jest.fn().mockResolvedValue(3),
      },
    };

    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        AppService,
        { provide: PrismaService, useValue: prismaService },
      ],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('root', () => {
    it('should return "Hello World!"', () => {
      expect(appController.getHello()).toBe('Hello World!');
    });
  });

  describe('testDb', () => {
    it('should return database connection status and users count', async () => {
      await expect(appController.testDb()).resolves.toEqual({
        connected: true,
        usersCount: 3,
      });
      expect(prismaService.user.count).toHaveBeenCalledTimes(1);
    });
  });
});
