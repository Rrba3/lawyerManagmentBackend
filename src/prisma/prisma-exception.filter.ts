import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Prisma } from '@prisma/client';
import type { Response } from 'express';

type PrismaException =
  | Prisma.PrismaClientKnownRequestError
  | Prisma.PrismaClientValidationError
  | Prisma.PrismaClientUnknownRequestError
  | Prisma.PrismaClientInitializationError
  | Prisma.PrismaClientRustPanicError;

/**
 * Global exception filter that translates Prisma errors into safe HTTP responses
 * without leaking internal database details.
 */
@Catch(
  Prisma.PrismaClientKnownRequestError,
  Prisma.PrismaClientValidationError,
  Prisma.PrismaClientUnknownRequestError,
  Prisma.PrismaClientInitializationError,
  Prisma.PrismaClientRustPanicError,
)
export class PrismaExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  catch(exception: PrismaException, host: ArgumentsHost): void {
    if (host.getType() !== 'http') {
      throw exception;
    }

    const response = host.switchToHttp().getResponse<Response>();

    if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      const { status, error, message } = this.mapKnownError(exception);
      if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
        this.logger.error(
          `Unhandled Prisma error [${exception.code}]`,
          exception.stack,
        );
      }
      response.status(status).json({
        statusCode: status,
        message,
        error,
      });
      return;
    }

    this.logger.error(
      `Unexpected Prisma error: ${exception.name}`,
      exception.stack,
    );
    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
      message: 'Internal server error',
      error: 'Internal Server Error',
    });
  }

  private mapKnownError(exception: Prisma.PrismaClientKnownRequestError): {
    status: HttpStatus;
    error: string;
    message: string;
  } {
    switch (exception.code) {
      case 'P2002': {
        const target = this.formatTarget(exception.meta?.target);
        return {
          status: HttpStatus.CONFLICT,
          error: 'Conflict',
          message: target
            ? `Unique constraint violation on ${target}`
            : 'Unique constraint violation',
        };
      }
      case 'P2025':
        return {
          status: HttpStatus.NOT_FOUND,
          error: 'Not Found',
          message: 'Record not found',
        };
      case 'P2003':
        return {
          status: HttpStatus.BAD_REQUEST,
          error: 'Bad Request',
          message: 'Invalid reference: related record does not exist',
        };
      default:
        return {
          status: HttpStatus.INTERNAL_SERVER_ERROR,
          error: 'Internal Server Error',
          message: 'Internal server error',
        };
    }
  }

  private formatTarget(target: unknown): string | null {
    if (Array.isArray(target)) {
      const fields = target.filter(
        (item): item is string => typeof item === 'string',
      );
      return fields.length > 0 ? fields.join(', ') : null;
    }
    if (typeof target === 'string' && target.trim().length > 0) {
      return target;
    }
    return null;
  }
}
