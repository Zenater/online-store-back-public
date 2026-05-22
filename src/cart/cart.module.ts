import { forwardRef, Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Cart } from './models/cart.model';
import { CartItem } from './models/cart-item.model';
import { Device } from '../device/device.model';
import { AuthModule } from '../auth/auth.module';
import { CartGateway } from './ cart.gateway';

@Module({
  imports: [
    SequelizeModule.forFeature([Cart, CartItem, Device]),
    forwardRef(() => AuthModule),
  ],
  controllers: [CartController],
  providers: [CartService, CartGateway],
  exports: [CartGateway],
})
export class CartModule {}
