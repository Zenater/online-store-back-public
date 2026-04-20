import { forwardRef, Module } from '@nestjs/common';
import { CartService } from './cart.service';
import { CartController } from './cart.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Cart } from './models/cart.model';
import { CartItem } from './models/cart-item.model';
import { Device } from '../device/device.model';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    SequelizeModule.forFeature([Cart, CartItem, Device]),
    forwardRef(() => AuthModule),
  ],
  controllers: [CartController],
  providers: [CartService],
})
export class CartModule {}
