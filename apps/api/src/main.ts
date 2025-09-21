import { NestFactory } from '@nestjs/core';
import { ApiModule } from './api.module';

async function bootstrap() {
  const app = await NestFactory.create(ApiModule);

  // Enable CORS for frontend
  app.enableCors({
    origin: ['http://localhost:3001', 'http://127.0.0.1:3001'],
    credentials: true,
  });

  // Set global prefix
  app.setGlobalPrefix('api');

  await app.listen(process.env.port ?? 3000);
  console.log('API server running on http://localhost:3000');
}
bootstrap();
