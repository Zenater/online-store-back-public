import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { DeviceImage } from './device-images.model';
import { CreateDeviceImageDto } from './dto/create-device-image.dto';
import { FilesService } from '../files/files.service';
import { Device } from '../device/device.model';

type DeviceImageCreateInput = {
  deviceId: number;
  original: string;
  webp: string | null;
  imageTitle: string | null;
  imageAlt: string | null;
};

@Injectable()
export class DeviceImagesService {
  constructor(
    @InjectModel(DeviceImage)
    private deviceImagesRepository: typeof DeviceImage,
    @InjectModel(Device)
    private deviceRepository: typeof Device,
    private fileService: FilesService,
  ) {}

  async create(deviceId: number, dto: CreateDeviceImageDto) {
    const fileData = await this.fileService.createFileWithMeta(
      dto.file,
      dto.imageTitle,
      dto.imageAlt,
    );

    return this.deviceImagesRepository.create({
      deviceId,
      original: fileData.original,
      webp: fileData.webp || null,
      imageTitle: fileData.imageTitle || null,
      imageAlt: fileData.imageAlt || null,
    } as unknown as DeviceImage);
  }

  async getAllByDevice(deviceId: number) {
    return this.deviceImagesRepository.findAll({
      where: { deviceId },
    });
  }

  async update(id: number, dto: Partial<CreateDeviceImageDto>) {
    const image = await this.deviceImagesRepository.findByPk(id);
    if (!image) return null;

    if (dto.file) {
      const fileData = await this.fileService.createFileWithMeta(
        dto.file,
        dto.imageTitle ?? image.imageTitle,
        dto.imageAlt ?? image.imageAlt,
      );
      image.original = fileData.original;
      image.webp = fileData.webp;
      image.imageTitle = fileData.imageTitle;
      image.imageAlt = fileData.imageAlt;
    } else {
      // Если только текст обновляем
      if (dto.imageTitle) image.imageTitle = dto.imageTitle;
      if (dto.imageAlt) image.imageAlt = dto.imageAlt;
    }

    return image.save();
  }

  async delete(id: number) {
    const image = await this.deviceImagesRepository.findByPk(id);
    if (!image) return null;
    await image.destroy();
    return { success: true };
  }

  async sync(deviceId: number, body: any, files: Express.Multer.File[]) {
    const images = body.images ?? [];

    const mainImageId = body.mainImageId ? Number(body.mainImageId) : null;

    const fileMap = new Map<number, Express.Multer.File>();

    files.forEach((file) => {
      const match = file.fieldname.match(/images\[(\d+)]\[file]/);
      if (match) fileMap.set(Number(match[1]), file);
    });

    const existing = await this.deviceImagesRepository.findAll({
      where: { deviceId },
    });

    const existingMap = new Map(existing.map((i) => [i.id, i]));

    const incomingIds = images.map((i) => Number(i.id)).filter(Boolean);

    // delete
    const deleteIds = existing
      .filter((i) => !incomingIds.includes(i.id))
      .map((i) => i.id);

    if (deleteIds.length) {
      await this.deviceImagesRepository.destroy({
        where: { id: deleteIds },
      });
    }

    const result: DeviceImage[] = [];

    for (const [index, img] of images.entries()) {
      const id = Number(img.id);
      const file = fileMap.get(index);

      // update
      if (id && existingMap.has(id)) {
        const image = existingMap.get(id)!;

        if (file) {
          const fileData = await this.fileService.createFileWithMeta(
            file,
            img.imageTitle ?? image.imageTitle,
            img.imageAlt ?? image.imageAlt,
          );

          Object.assign(image, fileData);
        } else {
          image.imageTitle = img.imageTitle ?? image.imageTitle;
          image.imageAlt = img.imageAlt ?? image.imageAlt;
        }

        image.sortOrder = Number(img.sortOrder) ?? image.sortOrder;

        await image.save();
        result.push(image);
        continue;
      }

      // create
      if (file) {
        const fileData = await this.fileService.createFileWithMeta(
          file,
          img.imageTitle,
          img.imageAlt,
        );

        const created = await this.deviceImagesRepository.create({
          deviceId,
          ...fileData,
          sortOrder: Number(img.sortOrder) ?? 0,
        } as any);

        result.push(created);
      }
    }

    let finalMainImageId: number | undefined = undefined;
    let mainImageObject = result.find((i) => i.id === mainImageId);

    if (mainImageId && mainImageObject) {
      finalMainImageId = mainImageId;
    } else if (result.length > 0) {
      finalMainImageId = result[0].id;
    }

    await this.deviceRepository.update(
      { mainImageId: finalMainImageId },
      { where: { id: deviceId } },
    );

    return {
      images: result,
      mainImage: mainImageObject,
    };
  }
}
