import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CartItem } from './models/cart-item.model';
import { Cart } from './models/cart.model';
import { Device } from '../device/device.model';
import { Sequelize } from 'sequelize-typescript';

@Injectable()
export class CartService {
  constructor(
    @InjectModel(Cart) private cartModel: typeof Cart,
    @InjectModel(CartItem) private cartItemModel: typeof CartItem,
    @InjectModel(Device) private deviceModel: typeof Device,
    private sequelize: Sequelize,
  ) {}

  async getOrCreateCart(userId: number) {
    let cart = await this.cartModel.findOne({ where: { userId } });

    if (!cart) {
      cart = await this.cartModel.create({ userId });
    }

    return cart;
  }

  async getCart(userId: number) {
    const cart = await this.cartModel.findOne({
      where: { userId },
      include: [
        {
          model: CartItem,
          include: [Device],
        },
      ],
    });
    if (!cart) {
      return {
        items: [],
        count: 0,
        price_amount: 0,
      };
    }

    const items = cart.items.map((item) => ({
      id: item.id,
      deviceId: item.deviceId,
      quantity: item.quantity,
      price: item.device.price,
    }));

    const count = items.reduce((sum, item) => sum + item.quantity, 0);

    const price_amount = items.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0,
    );

    return {
      items,
      count,
      price_amount,
    };
  }

  async addToCart(userId: number, deviceId: number, quantity: number) {
    if (quantity <= 0) {
      throw new BadRequestException('Quantity must be > 0');
    }

    const device = await this.deviceModel.findByPk(deviceId);
    if (!device) throw new NotFoundException('Device not found');

    return this.sequelize.transaction(async (t) => {
      const cart = await this.getOrCreateCart(userId);

      const existingItem = await this.cartItemModel.findOne({
        where: { cartId: cart.id, deviceId },
        transaction: t,
      });

      if (existingItem) {
        existingItem.quantity += quantity;
        return existingItem.save({ transaction: t });
      }

      return this.cartItemModel.create(
        {
          cartId: cart.id,
          deviceId,
          quantity,
        },
        { transaction: t },
      );
    });
  }

  async updateItem(userId: number, deviceId: number, quantity: number) {
    if (quantity < 0) {
      throw new BadRequestException('Quantity must be >= 0');
    }

    return this.sequelize.transaction(async (t) => {
      const cart = await this.getOrCreateCart(userId);

      const item = await this.cartItemModel.findOne({
        where: { cartId: cart.id, deviceId },
        transaction: t,
      });

      if (!item) throw new NotFoundException('Item not found');

      if (quantity === 0) {
        await item.destroy({ transaction: t });
        return { removed: true };
      }

      item.quantity = quantity;
      return item.save({ transaction: t });
    });
  }

  async removeItem(userId: number, deviceId: number) {
    const cart = await this.getOrCreateCart(userId);

    const item = await this.cartItemModel.findOne({
      where: { cartId: cart.id, deviceId },
    });

    if (!item) throw new NotFoundException('Item not found');

    await item.destroy();

    return { success: true };
  }

  async clearCart(userId: number) {
    const cart = await this.getOrCreateCart(userId);

    await this.cartItemModel.destroy({
      where: { cartId: cart.id },
    });

    return { success: true };
  }
}
