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
import { DeviceInfo } from '../device-info/device-info.model';
import { Brand } from '../brands/brands.model';
import { DeviceImage } from '../device-images/device-images.model';

interface DeviceCreationAttrs {
  name: string;
  price: number;
  rating?: number;
  description: string;
}

@Table({ tableName: 'devices' })
export class Device extends Model<Device, DeviceCreationAttrs> {
  @Column({
    type: DataType.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  declare name: string;

  @Column({ type: DataType.INTEGER, allowNull: false })
  declare price: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare stock: number;

  @Column({ type: DataType.INTEGER, defaultValue: 0 })
  declare rating: number;

  @ForeignKey(() => Brand)
  @Column
  declare brandId: number;

  @BelongsTo(() => Brand)
  declare brand: Brand;

  @ForeignKey(() => Type)
  @Column
  declare typeId: number;

  @BelongsTo(() => Type)
  declare type: Type;

  @HasMany(() => DeviceInfo, { as: 'info' })
  declare info: DeviceInfo[];

  @Column({ type: DataType.TEXT('long'), allowNull: true })
  declare description: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
    /*    validate: {
      len: [5, 500],
    },*/
  })
  declare shortDesc: string;

  @HasMany(() => DeviceImage)
  declare images: DeviceImage[];

  @ForeignKey(() => DeviceImage)
  @Column({ type: DataType.INTEGER, allowNull: true })
  declare mainImageId: number;

  @BelongsTo(() => DeviceImage, 'mainImageId')
  declare mainImage: DeviceImage;
}
