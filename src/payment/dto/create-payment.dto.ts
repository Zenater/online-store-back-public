import { IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
import { Transform, Type } from 'class-transformer';

export class CreatePaymentDto {
  @IsString()
  @Transform(({ value }) => String(value))
  @IsNotEmpty()
  readonly value: string;

  @IsString()
  @Transform(({ value }) => String(value))
  @IsNotEmpty()
  readonly currency: string;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly orderId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  readonly userId?: number;
}
