import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as process from 'node:process';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppValidationPipe } from './pipes/validation.pipe';
import { SequelizeFilter } from './utils/filter';
import { AppExceptionFilter } from './utils/appExceptionFilter';

async function start() {
  const app = await NestFactory.create(AppModule);
  const config = new DocumentBuilder()
    .setTitle('Online store API')
    .setDescription('Свагер')
    .setVersion('1.0')
    // .addTag('TAG')
    .build();
  app.enableCors({
    origin: 'http://localhost:3000',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: 'Content-Type, Authorization',
    credentials: true, // Разрешаем куки и авторизацию
  });
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('/api/docs', app, document);

  app.setGlobalPrefix('api');

  // app.useGlobalGuards(JwtAuthGuard);
  app.useGlobalPipes(new AppValidationPipe());
  app.useGlobalFilters(new SequelizeFilter(), new AppExceptionFilter());
  await app.listen(Number(process.env.PORT) || 4000);
}
start();
