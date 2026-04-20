import {
  BadRequestException,
  HttpException,
  ValidationPipe,
  ValidationPipeOptions,
} from '@nestjs/common';
import { ValidationError } from 'class-validator';

export class AppValidationPipe extends ValidationPipe {
  constructor(options?: ValidationPipeOptions) {
    super({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      exceptionFactory: (errors: ValidationError[]) => {
        const result: Record<string, string> = {};
        for (const error of errors) {
          const messages = Object.values(error.constraints ?? {});
          if (messages.length) {
            result[error.property] = messages[0];
          }
        }
/*        return new BadRequestException(
          HttpException.createBody(
            { errorCode: 'VALIDATION_ERROR', errors: result },
            'Bad Request',
            400,
          ),
        );*/
        return new BadRequestException({ details: result });
      },
      ...options,
    });
  }
}
