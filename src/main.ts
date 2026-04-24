import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Prefijo global (todas las rutas empiezan con /api)
  app.setGlobalPrefix('api');

  app.enableCors({
    origin: [
      'http://localhost:5173',
      'https://practice-ice-estimated-releases.trycloudflare.com',
    ],
    credentials: true,
  });

  // Validación automática de DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // elimina campos no definidos
      forbidNonWhitelisted: true, // lanza error si mandan campos extra
      transform: true, // convierte tipos automáticamente
    }),
  );

  await app.listen(3000);
}
bootstrap();
