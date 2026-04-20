import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import * as path from 'path';
// для работы с файлами
import * as fs from 'fs';
import sharp from 'sharp';
import { CreateDeviceImageDto } from '../device-images/dto/create-device-image.dto';
import { randomUUID } from 'crypto';

@Injectable()
export class FilesService {
  private async saveFile(file) {
    const fileName = randomUUID() + '.jpg';
    const filePath = path.resolve(process.cwd(), 'static');

    if (!fs.existsSync(filePath)) {
      fs.mkdirSync(filePath, { recursive: true });
    }

    await fs.promises.writeFile(path.join(filePath, fileName), file.buffer);

    return fileName;
  }

  private async convertToWebp(fileName: string) {
    const filePath = path.resolve(process.cwd(), 'static');
    const originalPath = path.join(filePath, fileName);

    const webpFileName = fileName.replace(/\.(jpg|jpeg|png)$/, '.webp');
    const webpPath = path.join(filePath, webpFileName);

    // Конвертируем в WebP только если файл ещё не существует
    if (!fs.existsSync(webpPath)) {
      await sharp(originalPath).webp({ quality: 80 }).toFile(webpPath);
    }

    return webpFileName;
  }

/*  async createFile(file) {
    try {
      const originalFileName = await this.saveFile(file);
      const webpFileName = await this.convertToWebp(originalFileName);

      return {
        original: originalFileName,
        webp: webpFileName,
      };
    } catch (e) {
      throw new HttpException(
        'Ошибка при записи файла',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }*/

/*  async createFiles(files) {
    try {
      const results = await Promise.all(
        files.map((file) => this.createFile(file)),
      );
      return results;
    } catch (e) {
      throw new HttpException(
        'Ошибка при записи файлов',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }*/

  async createFileWithMeta(file: Express.Multer.File, title?: string, alt?: string) {

    if (!file) {
      throw new Error('File is required');
    }

    const originalFileName = await this.saveFile(file);
    const webpFileName = await this.convertToWebp(originalFileName);

    return {
      original: originalFileName,
      webp: webpFileName,
      imageTitle: title,
      imageAlt: alt,
    };
  }

  async createFilesWithMeta(files: CreateDeviceImageDto[]) {
    return Promise.all(
      files.map((f) =>
        this.createFileWithMeta(f.file, f.imageTitle, f.imageAlt)),
    );
  }
}
