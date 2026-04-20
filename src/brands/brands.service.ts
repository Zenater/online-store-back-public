import {
  HttpException,
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateBrandDto } from './dto/create-brand.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Brand } from './brands.model';

@Injectable()
export class BrandsService {
  constructor(@InjectModel(Brand) private brandRepository: typeof Brand) {}

  async create(dto: CreateBrandDto) {
    return this.brandRepository.create(dto);
  }

  async getAll() {
    return this.brandRepository.findAll({
      include: { all: true },
    });
  }

  async findOne(id: number) {
    /*    const brand = await this.brandRepository.findByPk(id, {
      include: { all: true },
    });*/
    const brand = await this.brandRepository.findByPk(id);

    if (!brand) {
      throw new NotFoundException('Brand not found');
    }

    return brand;
  }

  async update(id: number, dto: CreateBrandDto) {
    const brand = await this.findItemOrFail(id);
    return brand.update(dto);
  }

  async remove(id: number) {
    /*    const brand = await this.brandRepository.findOne({
      where: { id },
    });*/
    const brand = await this.findItemOrFail(id);
    return brand.destroy();
    // return { message: 'Brand deleted successfully' };
  }
  private async findItemOrFail(id: number) {
    const brand = await this.brandRepository.findByPk(id);
    if (!brand) {
      throw new HttpException(
        `Brand with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }
    return brand;
  }
}
