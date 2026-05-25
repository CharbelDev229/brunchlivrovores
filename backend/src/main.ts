// Point d'entrée — Bootstrap NestJS avec CORS, validation globale et versioning API
import 'dotenv/config'; // Charger .env avant tout
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Préfixe global : tous les endpoints sont sous /api/v1
  app.setGlobalPrefix('api/v1');

  // CORS — autorise le frontend (3000 ou 3002 en dev)
  app.enableCors({
    origin: [
      'http://localhost:3000',
      'http://localhost:3001',
      'http://localhost:3002',
      'http://192.168.1.121:3000',
      process.env.FRONTEND_URL,
    ],
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'query'],
    credentials: true,
  });

  // Validation globale — strip les champs inconnus, rejette les données invalides
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // Supprime les champs non déclarés dans le DTO
      forbidNonWhitelisted: true, // Renvoie 400 si des champs inconnus sont envoyés
      transform: true,           // Convertit les types automatiquement (string → number)
    }),
  );

  const port = process.env.PORT ?? 4000;
  await app.listen(port, '0.0.0.0');

  console.log(`🚀 Backend Soxami démarré sur http://localhost:${port}/api/v1`);
}

bootstrap();