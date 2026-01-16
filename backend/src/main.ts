import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS so Next.js can talk to NestJS
  app.enableCors(); 
  
  await app.listen(3000);
}
bootstrap();