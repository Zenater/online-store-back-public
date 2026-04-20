import { Module } from '@nestjs/common';
import { DeviceInfoService } from './device-info.service';
import { DeviceInfoController } from './device-info.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { DeviceInfo } from './device-info.model';

@Module({
  imports: [SequelizeModule.forFeature([DeviceInfo])],
  controllers: [DeviceInfoController],
  providers: [DeviceInfoService],
})
export class DeviceInfoModule {}
