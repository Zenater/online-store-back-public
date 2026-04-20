import { Test, TestingModule } from '@nestjs/testing';
import { DeviceImagesController } from './device-images.controller';
import { DeviceImagesService } from './device-images.service';

describe('DeviceImagesController', () => {
  let controller: DeviceImagesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DeviceImagesController],
      providers: [DeviceImagesService],
    }).compile();

    controller = module.get<DeviceImagesController>(DeviceImagesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
