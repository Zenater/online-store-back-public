import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateDeviceDto } from './dto/create-device.dto';
import { InjectModel } from '@nestjs/sequelize';
import { FindDevicesDto } from './dto/find-device.dto';
import { Device } from './device.model';
import { Type } from '../type/type.model';
import { Brand } from '../brands/brands.model';
import { DeviceInfo } from '../device-info/device-info.model';
import { DeviceImage } from '../device-images/device-images.model';
import { Op, Order, OrderItem } from 'sequelize';
import { SortEnum } from '../common/types/types';


const sortMap: Record<SortEnum, OrderItem> = {
  [SortEnum.PRICE_ASC]: ['price', 'ASC'],
  [SortEnum.PRICE_DESC]: ['price', 'DESC'],
  [SortEnum.NAME_ASC]: ['name', 'ASC'],
  [SortEnum.NAME_DESC]: ['name', 'DESC'],
  [SortEnum.NEWEST]: ['createdAt', 'DESC'],
};

@Injectable()
export class DeviceService {
  constructor(@InjectModel(Device) private deviceRepository: typeof Device) {}

  async create(dto: CreateDeviceDto) {
    return this.deviceRepository.create({ ...dto });
  }

  async findAll(dto: FindDevicesDto) {
    const { brandId, typeId, page, limit, search, sort } = dto;

    const offset = (page - 1) * limit;

    const where: any = {};

    if (brandId) where.brandId = brandId;
    if (typeId) where.typeId = typeId;

    const searchTerm = search?.trim();


    if (searchTerm) {
      where[Op.or] = [
        { name: { [Op.iLike]: `%${searchTerm}%` } },
        { '$brand.name$': { [Op.iLike]: `%${searchTerm}%` } },
        { '$type.name$': { [Op.iLike]: `%${searchTerm}%` } },
      ];
    }

    const order: Order = [];

    if (sort && sortMap[sort]) {
      order.push(sortMap[sort]);
    } else {
      order.push(['id', 'DESC']);
    }

    const { count, rows } = await this.deviceRepository.findAndCountAll({
      where,
      limit,
      offset,
      order,
      distinct: true, //иначе count иногда ломается при include
      include: [
        {
          model: Brand,
          as: 'brand',
          attributes: ['id', 'name'],
        },
        {
          model: Type,
          as: 'type',
          attributes: ['id', 'name'],
        },
        {
          model: DeviceInfo,
          as: 'info',
          separate: true,
        },
        {
          model: DeviceImage,
          as: 'images',
          separate: true,
        },
        {
          model: DeviceImage,
          as: 'mainImage',
        },
      ],
    });

    return {
      count,
      page,
      limit,
      results: rows,
    };
  }

  async findOne(id: number) {
    const device = await this.deviceRepository.findByPk(id, {
      include: { all: true },
    });

    if (!device) {
      throw new NotFoundException('Device not found');
    }

    return device;
  }

  async update(id: number, dto: CreateDeviceDto) {
    const device = await this.findItemOrFail(id);
    return device.update(dto);
  }

  async remove(id: number) {
    const device = await this.findItemOrFail(id);
    return device.destroy();
  }

  private async findItemOrFail(id: number) {
    const device = await this.deviceRepository.findByPk(id);
    if (!device) {
      throw new HttpException(
        `Device with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }
    return device;
  }
}
