import { Module } from '@nestjs/common';
import { DeviceImagesService } from './device-images.service';
import { DeviceImagesController } from './device-images.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { FilesModule } from '../files/files.module';
import { DeviceImage } from './device-images.model';

@Module({
  imports: [
    SequelizeModule.forFeature([DeviceImage]),
    FilesModule,
    // forwardRef(() => DeviceModule), // если есть круговая зависимость
  ],
  providers: [DeviceImagesService],
  controllers: [DeviceImagesController],
  exports: [DeviceImagesService],
})
export class DeviceImagesModule {}
