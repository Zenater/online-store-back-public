import { Column, DataType, HasMany, Model, Table } from 'sequelize-typescript';
import { Device } from '../device/device.model';

interface BrandCreationAttrs {
  name: string;
}

@Table({ tableName: 'brands' })
export class Brand extends Model<Brand, BrandCreationAttrs> {
  @Column({
    type: DataType.INTEGER,
    unique: true,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({ type: DataType.STRING, unique: true, allowNull: false })
  declare name: string;

  @HasMany(() => Device)
  devices: Device[];
}
