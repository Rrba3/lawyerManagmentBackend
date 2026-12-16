import { ArgumentsHost, HttpStatus, Logger } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { Prisma } from '@prisma/client';
import { AppModule } from '../app.module';
import { UsersController } from '../components/users/users.controller';
import { PrismaExceptionFilter } from './prisma-exception.filter';
import { PrismaService } from './prisma.service';

function createHttpHost(jsonMock: jest.Mock, statusMock: jest.Mock): ArgumentsHost {
  return {
    getType: () => 'http',
    switchToHttp: () => ({
      getResponse: () => ({
        status: statusMock,
        json: jsonMock,
      }),
    }),
  } as unknown as ArgumentsHost;
}

describe('PrismaExceptionFilter', () => {
  let filter: PrismaExceptionFilter;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;
  let loggerSpy: jest.SpyInstance;

  beforeEach(() => {
    filter = new PrismaExceptionFilter();
    jsonMock = jest.fn();
    statusMock = jest.fn().mockReturnValue({ json: jsonMock });
    loggerSpy = jest.spyOn(Logger.prototype, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    loggerSpy.mockRestore();
  });

  it('maps P2002 unique constraint error with target to 409 Conflict', () => {
    const err = new Prisma.PrismaClientKnownRequestError(
      'Unique constraint failed on the fields: (`email`)',
      {
        code: 'P2002',
        clientVersion: '6.19.3',
        meta: { target: ['email'] },
      },
    );

    filter.catch(err, createHttpHost(jsonMock, statusMock));

    expect(statusMock).toHaveBeenCalledWith(HttpStatus.CONFLICT);
    expect(jsonMock).toHaveBeenCalledWith({
      statusCode: 409,
      message: 'Unique constraint violation on email',
      error: 'Conflict',
    });
  });

  it('maps P2002 unique constraint error without target to 409 Conflict', () => {
    const err = new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
      code: 'P2002',
      clientVersion: '6.19.3',
    });

    filter.catch(err, createHttpHost(jsonMock, statusMock));

    expect(statusMock).toHaveBeenCalledWith(HttpStatus.CONFLICT);
    expect(jsonMock).toHaveBeenCalledWith({
      statusCode: 409,
      message: 'Unique constraint violation',
      error: 'Conflict',
    });
  });

  it('maps P2025 record not found error to 404 Not Found', () => {
    const err = new Prisma.PrismaClientKnownRequestError('Record to update not found.', {
      code: 'P2025',
      clientVersion: '6.19.3',
    });

    filter.catch(err, createHttpHost(jsonMock, statusMock));

    expect(statusMock).toHaveBeenCalledWith(HttpStatus.NOT_FOUND);
    expect(jsonMock).toHaveBeenCalledWith({
      statusCode: 404,
      message: 'Record not found',
      error: 'Not Found',
    });
  });

  it('maps P2003 foreign key error to 400 Bad Request', () => {
    const err = new Prisma.PrismaClientKnownRequestError('Foreign key constraint failed', {
      code: 'P2003',
      clientVersion: '6.19.3',
      meta: { field_name: 'User_roleId_fkey' },
    });

    filter.catch(err, createHttpHost(jsonMock, statusMock));

    expect(statusMock).toHaveBeenCalledWith(HttpStatus.BAD_REQUEST);
    expect(jsonMock).toHaveBeenCalledWith({
      statusCode: 400,
      message: 'Invalid reference: related record does not exist',
      error: 'Bad Request',
    });
  });

  it('maps unhandled Prisma error codes to generic 500 without leaking DB details', () => {
    const err = new Prisma.PrismaClientKnownRequestError(
      'Table "public"."User" does not exist in Postgres',
      {
        code: 'P2021',
        clientVersion: '6.19.3',
      },
    );

    filter.catch(err, createHttpHost(jsonMock, statusMock));

    expect(loggerSpy).toHaveBeenCalled();
    expect(statusMock).toHaveBeenCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(jsonMock).toHaveBeenCalledWith({
      statusCode: 500,
      message: 'Internal server error',
      error: 'Internal Server Error',
    });
  });

  it('maps PrismaClientValidationError and PrismaClientUnknownRequestError to generic 500', () => {
    const validationErr = new Prisma.PrismaClientValidationError(
      'Invalid `prisma.user.create()` invocation: secret schema info',
      { clientVersion: '6.19.3' },
    );
    const unknownErr = new Prisma.PrismaClientUnknownRequestError(
      'raw postgres connection string leak',
      { clientVersion: '6.19.3' },
    );

    filter.catch(validationErr, createHttpHost(jsonMock, statusMock));
    expect(statusMock).toHaveBeenLastCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(jsonMock).toHaveBeenLastCalledWith({
      statusCode: 500,
      message: 'Internal server error',
      error: 'Internal Server Error',
    });

    filter.catch(unknownErr, createHttpHost(jsonMock, statusMock));
    expect(statusMock).toHaveBeenLastCalledWith(HttpStatus.INTERNAL_SERVER_ERROR);
    expect(jsonMock).toHaveBeenLastCalledWith({
      statusCode: 500,
      message: 'Internal server error',
      error: 'Internal Server Error',
    });
  });

  it('registers PrismaExceptionFilter globally in AppModule and propagates UsersController Prisma errors', async () => {
    const prismaCreateMock = jest.fn().mockRejectedValue(
      new Prisma.PrismaClientKnownRequestError('Unique constraint failed', {
        code: 'P2002',
        clientVersion: '6.19.3',
        meta: { target: ['email'] },
      }),
    );

    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(PrismaService)
      .useValue({
        user: {
          create: prismaCreateMock,
          count: jest.fn().mockResolvedValue(0),
        },
      })
      .compile();

    const registeredFilter = moduleRef.get(PrismaExceptionFilter);
    expect(registeredFilter).toBeInstanceOf(PrismaExceptionFilter);

    const usersController = moduleRef.get(UsersController);
    await expect(
      usersController.adduser({
        name: 'John Doe',
        email: 'john@example.com',
        password: 'StrongPassword123!',
        phone: '+21612345678',
        nationality: 'Tunisian',
        country: 'Tunisia',
        city: 'Sfax',
        governate: 'Sfax',
        adress: '123 Avenue Habib Bourguiba',
        postal_code: '3000',
        roleId: 1,
      }),
    ).rejects.toBeInstanceOf(Prisma.PrismaClientKnownRequestError);

    await moduleRef.close();
  });
});
