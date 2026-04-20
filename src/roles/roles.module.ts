import { Module } from '@nestjs/common';
import { RolesService } from './roles.service';
import { RolesController } from './roles.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Role } from './roles.model';
import { User } from '../users/users.model';
import { UserRoles } from './user-roles.model';

@Module({
  providers: [RolesService],
  controllers: [RolesController],
  //регистрация модели
  imports: [
    SequelizeModule.forFeature([Role,User, UserRoles])
  ],
  //экпорт сервиса для других моделей
  exports: [RolesService],
})
export class RolesModule {}
