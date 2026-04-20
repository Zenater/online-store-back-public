import {
  BelongsToMany,
  Column,
  DataType,
  Model,
  Table,
} from 'sequelize-typescript';
import { ApiProperty } from '@nestjs/swagger';
import { User } from '../users/users.model';
import { UserRoles } from './user-roles.model';

//для создания юзера типы
interface RoleCreationAttrs {
  value: string;
  description: string;
  // id?: number;
}

@Table({ tableName: 'roles' })
export class Role extends Model<Role, RoleCreationAttrs> {

  @ApiProperty({ example: '1', description: 'уник айди' })
  @Column({
    type: DataType.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @ApiProperty({ example: 'Admin', description: 'Значение роли' })
  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  declare value: string;

  @ApiProperty({ example: 'Администратор', description: 'описание роли' })
  @Column({ type: DataType.STRING, allowNull: false })
  declare description: string;
  // связь многа к многим
  @BelongsToMany(() => User, ()=> UserRoles)
  users: User[]
}
