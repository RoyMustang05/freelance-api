import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { ServicesModule } from './services/services.module';
import { PublicModule } from './public/public.module';

@Module({
  imports: [
    // Carga de variables de entorno globales desde el archivo .env
    ConfigModule.forRoot({ isGlobal: true }),
    
    // Conexión a base de datos PostgreSQL
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || '1234',
      database: process.env.DB_NAME || 'freelance',
      autoLoadEntities: true,
      synchronize: true, // Sincroniza las entidades automáticamente con Postgres en desarrollo
    }),
    UsersModule,
    AuthModule,
    ServicesModule,
    PublicModule,
  ],
})
export class AppModule {}
