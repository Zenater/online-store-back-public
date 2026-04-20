//простой обьект не содиржит логики, имеет только поля,
// для обмена данными между подсистеами
//клиент сервер - сервер сервер

import { ApiProperty } from '@nestjs/swagger';

export class CreateRoleDto {
  @ApiProperty({ example: 'Admin', description: 'Значение роли' })
  readonly value: string;

  @ApiProperty({ example: 'Администратор', description: 'описание роли' })
  readonly description: string;
}