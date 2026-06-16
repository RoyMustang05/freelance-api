import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Filtro de excepciones global
  app.useGlobalFilters(new AllExceptionsFilter());

  // Validaciones globales automáticas con DTOs
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));

  // Configuración de Swagger para documentación de la API
  const config = new DocumentBuilder()
    .setTitle('FreelanceHub API')
    .setDescription('Plataforma para publicación de servicios profesionales freelance')
    .setVersion('1.0')
    .addBearerAuth() // Habilita el botón de Authorize (JWT) en Swagger
    .build();
  
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log('Aplicación corriendo en http://localhost:3000/api');
}
bootstrap();
