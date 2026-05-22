import {
  BelongsTo,
  Column,
  DataType,
  ForeignKey,
  Model,
  Table,
} from 'sequelize-typescript';
import { Device } from '../device/device.model';

@Table({ tableName: 'device_images' })
export class DeviceImage extends Model<DeviceImage> {
  @Column({
    type: DataType.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  declare original: string;

  @Column({ type: DataType.STRING, allowNull: true })
  declare webp: string;

  @Column({ type: DataType.STRING, allowNull: true })
  declare imageTitle?: string;

  @Column({ type: DataType.STRING, allowNull: true })
  declare imageAlt?: string;

  @ForeignKey(() => Device)
  @Column
  declare deviceId: number;

  @BelongsTo(() => Device)
  declare device: Device;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare sortOrder?: number;

/*  get image() {
    return { original: this.original, webp: this.webp };
  }*/

  toJSON() {
    return {
      id: this.id,
      // image: this.image,
      imageTitle: this.imageTitle,
      imageAlt: this.imageAlt,
      // deviceId: this.deviceId,
      original: this.original,
      webp: this.webp,
      // sortOrder: this.sortOrder,
    };
  }
}
