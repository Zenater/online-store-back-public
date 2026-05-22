import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { User } from '../../users/users.model';

export enum OrderStatus {
  PENDING = 'pending',
  PAID = 'paid',
  CANCELED = 'canceled',
  COMPLETED = 'completed',
}
interface OrderCreationAttrs {
  userId: number;
  firstName: string;
  lastName: string;
  phone: string;
  email?: string | null;
  city: string;
  address: string;
  comment?: string | null;
  deliveryType: string;
  paymentType: string;
  totalPrice: number;
  itemsCount: number;
}
@Table({
  tableName: 'orders',
})
export class Order extends Model<Order, OrderCreationAttrs> {
  @Column({
    type: DataType.ENUM(...Object.values(OrderStatus)),
    defaultValue: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @ForeignKey(() => User)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  userId: number;

  @BelongsTo(() => User)
  user: User;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  firstName: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  lastName: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  phone: string;

  @Column({
    type: DataType.STRING,
    allowNull: true,
  })
  email: string | null;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  city: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  address: string;

  @Column({
    type: DataType.TEXT,
    allowNull: true,
  })
  comment: string | null;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  deliveryType: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  paymentType: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  totalPrice: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  itemsCount: number;
}
