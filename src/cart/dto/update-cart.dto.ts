import { IsInt, IsNumber, Min } from 'class-validator';
import { Type } from 'class-transformer';

export class UpdateCartDto {
  @Type(() => Number)
  @IsNumber({ allowNaN: false, allowInfinity: false })
  deviceId: number;

  @IsNumber({ allowNaN: false, allowInfinity: false })
  @IsInt()
  @Min(1)
  quantity: number;
}
