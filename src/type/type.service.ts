import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateTypeDto } from './dto/create-type.dto';
import { InjectModel } from '@nestjs/sequelize';
import { Type } from './type.model';
import { CreateBrandDto } from '../brands/dto/create-brand.dto';

@Injectable()
export class TypeService {
  constructor(@InjectModel(Type) private typeRepository: typeof Type) {}

  async create(dto: CreateTypeDto) {
    return this.typeRepository.create(dto);
  }

  findAll() {
    return this.typeRepository.findAll();
  }

  async findOne(id: number) {
    /*    const type = await this.typeRepository.findByPk(id, {
      include: { all: true },
    });*/
    return this.findItemOrFail(id);
  }

  async update(id: number, dto: CreateBrandDto) {
    const type = await this.findItemOrFail(id);
    return type.update(dto);
  }

  async remove(id: number) {
    const type = await this.findItemOrFail(id);
    return type.destroy();
  }

  private async findItemOrFail(id: number) {
    const type = await this.typeRepository.findByPk(id);
    if (!type) {
      throw new HttpException(
        `Type with id ${id} not found`,
        HttpStatus.NOT_FOUND,
      );
    }
    return type;
  }
}
