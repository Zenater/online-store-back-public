import { PartialType } from '@nestjs/mapped-types';
import { CreateDeviceImageDto } from '../../device-images/dto/create-device-image.dto';
import { IsNumber } from 'class-validator';

export class UpdateDeviceImageDto extends PartialType(CreateDeviceImageDto) {
  @IsNumber()
  id: number;
}