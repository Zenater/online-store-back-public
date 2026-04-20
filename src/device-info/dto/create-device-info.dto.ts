import { IsNumber, IsString } from 'class-validator';

export class CreateDeviceInfoDto {
  @IsString()
  readonly title: string;

  @IsString()
  readonly description: string;

  @IsNumber()
  readonly deviceId: number;
}
