import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { CartItem } from './models/cart-item.model';
import { Cart } from './models/cart.model';
import { Device } from '../device/device.model';
import { Sequelize } from 'sequelize-typescript';
import { CartGateway } from './ cart.gateway';

@Injectable()
export class CartService {
  constructor(
    @InjectModel(Cart) private cartModel: typeof Cart,
    @InjectModel(CartItem) private cartItemModel: typeof CartItem,
    @InjectModel(Device) private deviceModel: typeof Device,
    private sequelize: Sequelize,
    private readonly cartGateway: CartGateway,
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
          include: [
            {
              model: Device,
              include: [
                {
                  association: 'mainImage',
                },
              ],
            },
          ],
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

    const items = cart.items
      .map((item) => {
        return {
          id: item.id,
          deviceId: item.deviceId,
          quantity: item.quantity,
          stock: item.device.stock,
          price: item.device.price,
          name: item.device.name,
          mainImage: item.device.mainImage,
        };
      })
      .sort((a, b) => a.deviceId - b.deviceId);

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

    if (!device) {
      throw new NotFoundException('Device not found');
    }

    await this.sequelize.transaction(async (t) => {
      const cart = await this.getOrCreateCart(userId);

      const existingItem = await this.cartItemModel.findOne({
        where: {
          cartId: cart.id,
          deviceId,
        },
        transaction: t,
      });

      const currentQty = existingItem?.quantity ?? 0;

      const newQty = currentQty + quantity;

      if (device.stock === 0 || newQty > device.stock) {
        throw new ConflictException(
          device.stock === 0
            ? 'Product is out of stock'
            : `Maximum available quantity is ${device.stock}`,
        );
      }

      if (existingItem) {
        existingItem.quantity = newQty;

        await existingItem.save({
          transaction: t,
        });
      } else {
        await this.cartItemModel.create(
          {
            cartId: cart.id,
            deviceId,
            quantity,
          },
          {
            transaction: t,
          },
        );
      }
    });

    const fullCart = await this.getCart(userId);

    this.cartGateway.emitCartUpdate(userId, fullCart);

    return fullCart;
  }

  async updateItem(userId: number, deviceId: number, quantity: number) {
    if (quantity <= 0) {
      throw new BadRequestException('Quantity must be > 0');
    }

    const device = await this.deviceModel.findByPk(deviceId);

    if (!device) {
      throw new NotFoundException('Device not found');
    }

    if (device.stock === 0 || quantity > device.stock) {
      throw new ConflictException(
        device.stock === 0
          ? 'Товар отсутствует на складе'
          : `Максимально доступное количество составляет ${device.stock}`,
      );
    }

    await this.sequelize.transaction(async (t) => {
      const cart = await this.getOrCreateCart(userId);

      const item = await this.cartItemModel.findOne({
        where: {
          cartId: cart.id,
          deviceId,
        },
        transaction: t,
      });

      if (!item) {
        throw new NotFoundException('Cart item not found');
      }

      item.quantity = quantity;

      await item.save({
        transaction: t,
      });
    });

    const fullCart = await this.getCart(userId);

    this.cartGateway.emitCartUpdate(userId, fullCart);

    return fullCart;
  }

  async removeItem(userId: number, deviceId: number) {
    await this.sequelize.transaction(async (t) => {
      const cart = await this.getOrCreateCart(userId);

      const item = await this.cartItemModel.findOne({
        where: {
          cartId: cart.id,
          deviceId,
        },
        transaction: t,
      });

      if (!item) {
        throw new NotFoundException('Item not found');
      }

      await item.destroy({
        transaction: t,
      });
    });

    const fullCart = await this.getCart(userId);

    this.cartGateway.emitCartUpdate(userId, fullCart);

    return fullCart;
  }

  async clearCart(userId: number) {
    await this.sequelize.transaction(async (t) => {
      const cart = await this.getOrCreateCart(userId);

      await this.cartItemModel.destroy({
        where: {
          cartId: cart.id,
        },
        transaction: t,
      });
    });

    const fullCart = await this.getCart(userId);

    this.cartGateway.emitCartUpdate(userId, fullCart);

    return fullCart;
  }
}
