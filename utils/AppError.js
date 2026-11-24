export class AppError extends Error {
  constructor(errorCode, message) {
    super(message);
    this.name = 'AppError';
    this.errorCode = errorCode;
  }
}

