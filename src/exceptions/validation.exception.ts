import { HttpException, HttpStatus } from '@nestjs/common';

export class ValidationException extends HttpException {
  constructor(details: Record<string, string>) {
    super(
      {
        details,
      },
      HttpStatus.BAD_REQUEST,
    );
  }
}
