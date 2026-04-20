
import { ApiProperty } from '@nestjs/swagger';
import {IsNumber, IsString} from "class-validator";
//простой обьект не содиржит логики, имеет только поля,
// для обмена данными между подсистеами
//клиент сервер - сервер сервер

export class AddRoleDto {
  @IsString({message: "Должно быть строкой"})
  @ApiProperty({ example: 'ADMIN', description: 'role' })
  readonly value: string;

  @IsNumber({}, {message: "Должно быть числом"})
  @ApiProperty({ example: '1', description: 'id' })
  readonly userID: number;
}
