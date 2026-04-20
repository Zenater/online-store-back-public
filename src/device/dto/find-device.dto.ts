import { IsNumber, IsOptional, IsString, Min, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';
import { SortEnum } from '../../common/types/types';

export class FindDevicesDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly brandId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly typeId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  readonly page = 1;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  readonly limit = 9;

  @IsOptional()
  @Type(() => String)
  @IsString()
  readonly search?: string;

  @IsOptional()
  @IsEnum(SortEnum)
  readonly sort?: SortEnum;
}
