import { IsInt, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateCartDto {
  @Type(() => Number)
  @IsNumber({ allowNaN: false, allowInfinity: false })
  readonly deviceId: number;

  @IsNumber({ allowNaN: false, allowInfinity: false })
  @IsInt()
  @Min(1)
  quantity: number;
}
