import { Controller, Get } from '@nestjs/common';
import { ServicesService } from '../services/services.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('Public Endpoints')
@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get('services')
  @ApiOperation({ summary: 'Obtener el catálogo público de servicios freelance' })
  @ApiResponse({ status: 200, description: 'Lista de servicios retornada exitosamente' })
  async getServices() {
    const services = await this.servicesService.findAll();
    
    // Mapeamos para retornar solo lo que requiere la rúbrica
    return services.map(service => ({
      id: service.id,
      title: service.title,
      category: service.category,
      price: Number(service.price),
      providerName: service.provider ? service.provider.name : 'N/A',
    }));
  }
}
