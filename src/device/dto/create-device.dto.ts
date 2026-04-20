import {
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Length,
  Max,
  Min,
} from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreateDeviceDto {
  @IsString()
  @Transform(({ value }) => String(value))
  @IsNotEmpty()
  readonly name: string;

  @Type(() => Number)
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Transform(({ value }) => Number(value))
  @Min(0)
  readonly price: number;

  @Type(() => Number)
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Min(0)
  @Max(5)
  @IsOptional()
  readonly rating?: number;

  @Type(() => Number)
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @Transform(({ value }) => Number(value))
  @Min(0)
  readonly stock: number;

  @IsString()
  @IsOptional()
  readonly images?: any;

  @Type(() => Number)
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @IsOptional()
  readonly brandId?: number;

  @Type(() => Number)
  @IsNumber({ allowNaN: false, allowInfinity: false })
  @IsOptional()
  readonly typeId?: number;

  @IsString()
  @Type(() => String)
  @Transform(({ value }) => String(value))
  readonly description: string;

  @IsString()
  @Length(0, 500)
  @IsOptional()
  readonly shortDesc?: string;
}
