import 'reflect-metadata';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { json } from 'express';
import helmet from 'helmet';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { appConfig } from './common/config/app.config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: appConfig.allowedOrigins,
    methods: ['POST', 'OPTIONS'],
    credentials: false,
  });
  app.use(helmet());
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: { enableImplicitConversion: false },
    }),
  );
  app.use(json({ limit: '25kb' }));
  app.set('trust proxy', 1);

  await app.listen(appConfig.port);
  // eslint-disable-next-line no-console
  console.log(`API listening on port ${appConfig.port}`);
}

bootstrap();
