import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFiles,
  UploadedFile,
} from '@nestjs/common';
import { DeviceImagesService } from './device-images.service';
import { CreateDeviceImageDto } from './dto/create-device-image.dto';
import { UpdateDeviceImageDto } from './dto/update-device-image.dto';
import {
  AnyFilesInterceptor,
  FileFieldsInterceptor,
  FileInterceptor,
} from '@nestjs/platform-express';

@Controller('device-images')
export class DeviceImagesController {
  constructor(private readonly deviceImagesService: DeviceImagesService) {}

/*  @Post()
  @UseInterceptors(FileFieldsInterceptor([
    { name: 'file', maxCount: 10 },
  ]))*/

  @Post(':deviceId/images')
  @UseInterceptors(FileInterceptor('file'))
  async create(
    @Param('deviceId') deviceId: number,
    @Body() body: Omit<CreateDeviceImageDto, 'file'>,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.deviceImagesService.create(deviceId, { ...body, file });
  }

  @Get(':deviceId')
  async getAll(@Param('deviceId') deviceId: number) {
    return this.deviceImagesService.getAllByDevice(deviceId);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('file'))
  async update(
    @Param('id') id: number,
    @Body() body: Partial<Omit<CreateDeviceImageDto, 'file'>>,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.deviceImagesService.update(id, { ...body, file });
  }

  @Patch(':deviceId/images')
  @UseInterceptors(AnyFilesInterceptor())
  async syncImages(
    @Param('deviceId') deviceId: number,
    @Body() body,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.deviceImagesService.sync(deviceId, body, files);
  }

  @Delete(':id')
  async delete(@Param('id') id: number) {
    return this.deviceImagesService.delete(id);
  }
}
