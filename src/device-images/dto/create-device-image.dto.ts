import { IsNumber, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateDeviceImageDto {
  // Файл приходит как multer file
  @Type(() => Object)
  readonly file: Express.Multer.File;

  @IsOptional()
  @IsString()
  readonly imageTitle?: string;

  @IsOptional()
  @IsString()
  readonly imageAlt?: string;

  @IsOptional()
  @IsNumber()
  readonly sortOrder?: number;
}
