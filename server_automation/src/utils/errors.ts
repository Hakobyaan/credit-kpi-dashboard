export class AppError extends Error {
  public data: unknown = null;
  public name: string = 'APP_ERROR';
  public status: number = 505;

  constructor(message: string, data: unknown = null) {
    super();
    this.message = message;
    this.data = data;
  }

  public get error(): { message: string; data: unknown } {
    return {
      message: this.message,
      data: this.data,
    };
  }
}

export class BadRequest extends AppError {
  public status: number = 400;
  public name: string = 'BAD_REQUEST';

  constructor(message?: string, data: unknown = null) {
    super(message ?? 'BadRequest !', data);
  }
}

export class Forbidden extends AppError {
  public status: number = 400;
  public name: string = 'FORBIDDEN';

  constructor(message?: string, data: unknown = null) {
    super(message ?? 'Forbidden !', data);
  }
}

export class Unauthorized extends AppError {
  public status: number = 401;
  public name: string = 'UNAUTHORIZED';

  constructor(message?: string, data: unknown = null) {
    super(message ?? 'Unauthorized !', data);
  }
}