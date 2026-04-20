import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
} from '@nestjs/common';

@Catch(HttpException)
export class AppExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    const status = exception.getStatus();
    const res = exception.getResponse();

    let details: Record<string, string> = {};

    if (typeof res === 'string') {
      details = { message: res };
    } else if (typeof res === 'object') {
      if ('details' in res) {
        details = res.details as Record<string, string>;
      } else if ('message' in res) {
        if (Array.isArray(res.message)) {
          details = { message: res.message[0] };
        } else {
          details = { message: res.message as string };
        }
      }
    }

    response.status(status).json({
      details,
    });
  }
}
