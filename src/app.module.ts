import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { ConfigModule } from '@nestjs/config';
import * as process from 'node:process';
import { User } from './users/users.model';
import { UsersModule } from './users/users.module';
import { RolesModule } from './roles/roles.module';
import { Role } from './roles/roles.model';
import { UserRoles } from './roles/user-roles.model';
import { Post } from './posts/posts.model';
import { FilesModule } from './files/files.module';
import { ServeStaticModule } from '@nestjs/serve-static';
import * as path from 'path';
import { PostsModule } from './posts/posts.module';
import { BrandsModule } from './brands/brands.module';
import { DeviceModule } from './device/device.module';
import { Device } from './device/device.model';
import { TypeModule } from './type/type.module';
import { Type } from './type/type.model';
import { DeviceInfoModule } from './device-info/device-info.module';
import { DeviceInfo } from './device-info/device-info.model';
import { join } from 'path';
import { Brand } from './brands/brands.model';
import { DeviceImagesModule } from './device-images/device-images.module';
import { DeviceImage } from './device-images/device-images.model';
import { PaymentModule } from './payment/payment.module';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';
import { CartModule } from './cart/cart.module';
import { CartItem } from './cart/models/cart-item.model';
import { Cart } from './cart/models/cart.model';
import { OrdersModule } from './orders/orders.module';

@Module({
  controllers: [],
  providers: [],
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [`.${process.env.NODE_ENV || 'development'}.env`, '.env'],
    }),
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      graphiql: true,
      typePaths: ['./**/*.graphql'],
      definitions: {
        path: join(process.cwd(), 'src/graphql.ts'),
        outputAs: 'class',
      },
    }),
    ServeStaticModule.forRoot({
      // rootPath: path.resolve(__dirname, 'static'),
      rootPath: join(process.cwd(), 'static'),
      serveRoot: '/media',
    }),
    SequelizeModule.forRoot({
      dialect: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      models: [
        User,
        Role,
        UserRoles,
        Post,
        Device,
        Type,
        DeviceInfo,
        Brand,
        DeviceImage,
        Cart,
        CartItem,
      ],
      //сиквалайз создавал таблицы в бд на основе моделей
      autoLoadModels: true,
      synchronize: false,
    }),
    UsersModule,
    RolesModule,
    FilesModule,
    PostsModule,
    BrandsModule,
    DeviceModule,
    TypeModule,
    DeviceInfoModule,
    DeviceImagesModule,
    PaymentModule,
    CartModule,
    OrdersModule,
  ],
})
export class AppModule {}
