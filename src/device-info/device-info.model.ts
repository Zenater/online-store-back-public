import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  HasMany,
  Model,
  Table,
} from 'sequelize-typescript';
import { Type } from '../type/type.model';
import { Device } from '../device/device.model';

interface DeviceCreationAttrs {
  title: string;
  description: string;
  deviceId: number;
}

@Table({ tableName: 'device_info' })
export class DeviceInfo extends Model<DeviceInfo, DeviceCreationAttrs> {
  @Column({
    type: DataType.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare title: string;

  @Column({ type: DataType.STRING, allowNull: false })
  declare description: string;

  @ForeignKey(() => Device)
  @Column({ type: DataType.INTEGER })
  declare deviceId: number;

  @BelongsTo(() => Device)
  declare device: Device;
}
