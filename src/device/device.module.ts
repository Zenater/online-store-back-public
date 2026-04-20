import { Module } from '@nestjs/common';
import { DeviceService } from './device.service';
import { DeviceController } from './device.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Device } from './device.model';
import { FilesModule } from '../files/files.module';
import { Brand } from '../brands/brands.model';
import { Type } from '../type/type.model';
import { DeviceResolver } from './device.resolver';

@Module({
  imports: [SequelizeModule.forFeature([Device, Brand, Type]), FilesModule],
  controllers: [DeviceController],
  providers: [DeviceService, DeviceResolver],
})
export class DeviceModule {}
