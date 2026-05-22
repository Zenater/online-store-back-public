import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Sequelize } from 'sequelize-typescript';
import { CreateOrderDto } from './dto/create-order.dto';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { Cart } from '../cart/models/cart.model';
import { CartItem } from '../cart/models/cart-item.model';
import { Device } from '../device/device.model';

@Injectable()
export class OrdersService {
  constructor(
    @InjectModel(Order)
    private readonly orderRepository: typeof Order,

    @InjectModel(OrderItem)
    private readonly orderItemRepository: typeof OrderItem,

    @InjectModel(Cart)
    private readonly cartRepository: typeof Cart,

    private readonly sequelize: Sequelize,
  ) {}

  async create(userId: number, dto: CreateOrderDto) {
    const transaction = await this.sequelize.transaction();

    try {
      const cart = await this.cartRepository.findOne({
        where: { userId },
        include: [
          {
            model: CartItem,
            include: [Device],
          },
        ],
        transaction,
      });

      if (!cart || !cart.items?.length) {
        throw new BadRequestException('Cart is empty');
      }

      let totalPrice = 0;
      let itemsCount = 0;

      for (const item of cart.items) {
        if (item.quantity > item.device.stock) {
          throw new BadRequestException(`${item.device.name} out of stock`);
        }

        totalPrice += item.device.price * item.quantity;
        itemsCount += item.quantity;
      }

      const order = await this.orderRepository.create(
        {
          userId,
          firstName: dto.firstName,
          lastName: dto.lastName,
          phone: dto.phone,

          email: dto.email ?? null,
          city: dto.city,
          address: dto.address,

          comment: dto.comment ?? null,

          deliveryType: dto.deliveryType,
          paymentType: dto.paymentType,

          totalPrice,
          itemsCount,
        },
        { transaction },
      );

      const orderItems: any[] = [];

      for (const item of cart.items) {
        const currentPrice = item.device.price;

        orderItems.push({
          orderId: order.id,
          deviceId: item.device.id,
          name: item.device.name,
          price: currentPrice,
          quantity: item.quantity,
          totalPrice: currentPrice * item.quantity,
        });

        await item.device.update(
          {
            stock: item.device.stock - item.quantity,
          },
          { transaction },
        );
      }

      await this.orderItemRepository.bulkCreate(orderItems as any, {
        transaction,
      });

      await CartItem.destroy({
        where: { cartId: cart.id },
        transaction,
      });

      await transaction.commit();

      return await this.getById(order.id, userId);
    } catch (e) {
      await transaction.rollback();
      throw e;
    }
  }
  async getById(orderId: number, userId: number) {
    const order = await this.orderRepository.findOne({
      where: {
        id: orderId,
        userId,
      },
      include: [
        {
          model: OrderItem,
          include: [Device],
        },
      ],
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async getMyOrders(userId: number) {
    return await this.orderRepository.findAll({
      where: {
        userId,
      },
      include: [OrderItem],
      order: [['createdAt', 'DESC']],
    });
  }
}
