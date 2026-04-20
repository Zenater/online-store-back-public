import { Injectable } from '@nestjs/common';
import { CreateDeviceInfoDto } from './dto/create-device-info.dto';
import { UpdateDeviceInfoDto } from './dto/update-device-info.dto';
import { DeviceInfo } from './device-info.model';
import { InjectModel } from '@nestjs/sequelize';

@Injectable()
export class DeviceInfoService {
  constructor(
    @InjectModel(DeviceInfo) private deviceInfoRepository: typeof DeviceInfo,
  ) {}
  create(dto: CreateDeviceInfoDto) {
    return this.deviceInfoRepository.create(dto);
  }

  findAll() {
    return this.deviceInfoRepository.findAll({
      include: [{ model: DeviceInfo, as: 'info' }],
    });
  }

  findOne(id: number) {
    return `This action returns a #${id} deviceInfo`;
  }

  update(id: number, updateDeviceInfoDto: UpdateDeviceInfoDto) {
    return `This action updates a #${id} deviceInfo`;
  }

  remove(id: number) {
    return `This action removes a #${id} deviceInfo`;
  }
}
