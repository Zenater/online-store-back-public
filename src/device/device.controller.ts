import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { DeviceService } from './device.service';
import { CreateDeviceDto } from './dto/create-device.dto';
import { FindDevicesDto } from './dto/find-device.dto';
import { FilesInterceptor } from '@nestjs/platform-express';

@Controller('device')
export class DeviceController {
  constructor(private readonly deviceService: DeviceService) {}
  //UploadedFile всегда ожидает один файл
  @Post()
  // @UseInterceptors(FilesInterceptor('images'))
  create(
    @Body() dto: CreateDeviceDto,
  ) {
    return this.deviceService.create(dto);
  }

  @Get()
  findAll(@Query() dto: FindDevicesDto) {
    return this.deviceService.findAll(dto);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.deviceService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id',ParseIntPipe) id: number, @Body() dto: CreateDeviceDto) {
    return this.deviceService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(204)
  remove(@Param('id') id: string) {
    return this.deviceService.remove(+id);
  }
}
