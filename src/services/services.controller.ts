import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ServicesService } from './services.service';
import { CreateServiceDto } from '../auth/dto/create-service.dto';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';

@ApiTags('Services Management (Authenticated)')
@ApiBearerAuth() // Requiere token Bearer en Swagger
@Controller('services')
@UseGuards(AuthGuard('jwt')) // Bloquea la ruta completa
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post()
  @ApiOperation({ summary: 'Publicar un servicio freelance (Solo para usuarios autenticados)' })
  @ApiResponse({ status: 201, description: 'Servicio publicado con éxito' })
  @ApiResponse({ status: 401, description: 'No autorizado / Token ausente o incorrecto' })
  async create(@Body() createServiceDto: CreateServiceDto, @Req() req) {
    // req.user viene inyectado directamente desde JwtStrategy
    const user = req.user;
    return this.servicesService.create(createServiceDto, user);
  }
}
