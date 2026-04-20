import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, Length } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'фывыфв@mail.ru', description: 'email' })
  @IsString({ message: 'Должно быть строкой' })
  @IsEmail({}, { message: 'Некорректный email' })
  readonly email: string;

  @ApiProperty({ example: '********', description: 'password' })
  @IsString({ message: 'Должно быть строкой' })
  @Length(8, 30, { message: 'Длина пароля должна быть от 8 до 30 символов' })
  readonly password: string;
}
