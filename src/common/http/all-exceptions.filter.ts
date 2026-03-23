import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiError } from './api-error';
import { ApiResponse } from './api-response';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const requestId = (request.headers['x-request-id'] as string | undefined) ?? crypto.randomUUID();

    const apiResponse = this.toApiResponse(exception, requestId);

    // eslint-disable-next-line no-console
    console.error({
      requestId,
      path: request.url,
      method: request.method,
      exception,
    });

    response.status(apiResponse.status ?? HttpStatus.INTERNAL_SERVER_ERROR).json(apiResponse);
  }

  private toApiResponse(exception: unknown, requestId: string): ApiResponse<null> {
    if (exception instanceof ApiError) {
      return {
        error: true,
        errorType: exception.errorType,
        errorCode: exception.errorCode ?? exception.error,
        message: exception.message,
        data: null,
        meta: {
          requestId,
          details: exception.details,
        },
        status: exception.status,
      };
    }

    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const response = exception.getResponse() as
        | { message?: string; error?: string; statusCode?: number }
        | string;

      const message = typeof response === 'string' ? response : response.message ?? 'Unexpected error';

      return {
        error: true,
        errorCode: 'UNEXPECTED_ERROR',
        message,
        data: null,
        meta: { requestId },
        status,
      };
    }

    return {
      error: true,
      errorCode: 'UNEXPECTED_ERROR',
      message: 'Unexpected error',
      data: null,
      meta: { requestId },
      status: HttpStatus.INTERNAL_SERVER_ERROR,
    };
  }
}

