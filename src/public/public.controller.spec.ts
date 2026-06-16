import { Test, TestingModule } from '@nestjs/testing';
import { PublicController } from './public.controller';
import { ServicesService } from '../services/services.service';

describe('PublicController', () => {
  let controller: PublicController;
  let mockServicesService = {
    findAll: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PublicController],
      providers: [
        {
          provide: ServicesService,
          useValue: mockServicesService,
        },
      ],
    }).compile();

    controller = module.get<PublicController>(PublicController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
