export type ApiErrorCategory =
  | 'VALIDATION_ERROR'
  | 'AUTH_ERROR'
  | 'AUTHORIZATION_ERROR'
  | 'DB_ERROR'
  | 'NOT_FOUND'
  | 'CONFLICT'
  | 'UNEXPECTED_ERROR';

export class ApiError extends Error {
  readonly status: number;

  readonly error: ApiErrorCategory;

  readonly errorType?: string;

  readonly errorCode?: string;

  readonly alertType?: string;

  readonly details?: unknown;

  constructor(params: {
    status: number;
    message: string;
    error: ApiErrorCategory;
    errorType?: string;
    errorCode?: string;
    alertType?: string;
    details?: unknown;
  }) {
    super(params.message);
    this.status = params.status;
    this.error = params.error;
    this.errorType = params.errorType;
    this.errorCode = params.errorCode;
    this.alertType = params.alertType;
    this.details = params.details;
  }
}

export class PayloadValidationError extends ApiError {
  constructor(details?: unknown, errorCode = 'PAYLOAD_INVALID') {
    super({
      status: 400,
      message: 'Payload validation failed',
      error: 'VALIDATION_ERROR',
      errorCode,
      details,
    });
  }
}

export class InvalidCredentialsError extends ApiError {
  constructor() {
    super({
      status: 401,
      message: 'Invalid credentials',
      error: 'AUTH_ERROR',
      errorCode: 'INVALID_CREDENTIALS',
    });
  }
}

export class AuthorizationError extends ApiError {
  constructor(message = 'You are not allowed to perform this action', errorCode = 'FORBIDDEN') {
    super({
      status: 403,
      message,
      error: 'AUTHORIZATION_ERROR',
      errorCode,
    });
  }
}

export class EntityNotFoundError extends ApiError {
  constructor(entityName: string, details?: unknown, errorCode = 'ENTITY_NOT_FOUND') {
    super({
      status: 404,
      message: `${entityName} not found`,
      error: 'NOT_FOUND',
      errorCode,
      details,
    });
  }
}

export class DbInsertError extends ApiError {
  constructor(message = 'Error inserting entity', details?: unknown) {
    super({
      status: 500,
      message,
      error: 'DB_ERROR',
      errorCode: 'DB_INSERT_ERROR',
      details,
    });
  }
}

export class DbUpdateError extends ApiError {
  constructor(message = 'Error updating entity', details?: unknown) {
    super({
      status: 500,
      message,
      error: 'DB_ERROR',
      errorCode: 'DB_UPDATE_ERROR',
      details,
    });
  }
}

