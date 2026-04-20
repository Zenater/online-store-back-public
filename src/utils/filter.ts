import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  BadRequestException,
  InternalServerErrorException,
} from '@nestjs/common';
import {
  BaseError,
  UniqueConstraintError,
  ValidationError,
  ForeignKeyConstraintError,
  ExclusionConstraintError,
} from 'sequelize';

@Catch(BaseError)
export class SequelizeFilter implements ExceptionFilter {
  catch(exception: BaseError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    const details: Record<string, string> = {};

    // Ошибки из-за данных клиента → 400
    if (
      exception instanceof UniqueConstraintError ||
      exception instanceof ValidationError ||
      exception instanceof ForeignKeyConstraintError ||
      exception instanceof ExclusionConstraintError
    ) {
      if ('errors' in exception && Array.isArray(exception.errors)) {
        exception.errors.forEach((err) => {
          details[err.path || 'field'] = err.message;
        });
      } else {
        details['field'] = exception.message;
      }

      response.status(400).json({details });
      return;
    }

    // Любая другая ошибка → 500
    details['server'] = exception.message;
    response.status(500).json({ details });
  }
}
