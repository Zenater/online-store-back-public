import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Cart } from './cart.model';
import { Device } from '../../device/device.model';

interface CartItemCreationAttrs {
  cartId: number;
  deviceId: number;
  quantity: number;
}

@Table({ tableName: 'cart_items' })
export class CartItem extends Model<CartItem, CartItemCreationAttrs> {
  @Column({
    type: DataType.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  })
  declare id: number;

  @ForeignKey(() => Cart)
  @Column({ allowNull: false })
  declare cartId: number;

  @ForeignKey(() => Device)
  @Column({ allowNull: false })
  declare deviceId: number;

  @Column({ type: DataType.INTEGER, allowNull: false, defaultValue: 1 })
  declare quantity: number;

  @BelongsTo(() => Cart)
  declare cart: Cart;

  @BelongsTo(() => Device)
  declare device: Device;
}
