import { IsEmail, IsOptional, IsString } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  readonly firstName: string;

  @IsString()
  readonly lastName: string;

  @IsString()
  readonly phone: string;

  @IsOptional()
  @IsEmail()
  readonly email?: string;

  @IsString()
  readonly city: string;

  @IsString()
  readonly address: string;

  @IsOptional()
  @IsString()
  readonly comment?: string;

  @IsString()
  readonly deliveryType: string;

  @IsString()
  readonly paymentType: string;
}
