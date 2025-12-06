// src/modules/stage/model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../database';

export interface IStage {
  id: number;
  code: string;
  name: string;
  description?: string | null;
  orderIndex: number;
  isFinal: boolean;
  defaultKpiDays?: number | null;
}

export type StageCreation = Optional<
  IStage,
  'id' | 'description' | 'isFinal' | 'defaultKpiDays'
>;

class Stage extends Model<IStage, StageCreation> implements IStage {
  public id!: number;
  public code!: string;
  public name!: string;
  public description!: string | null;
  public orderIndex!: number;
  public isFinal!: boolean;
  public defaultKpiDays!: number | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Stage.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    code: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    orderIndex: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'order_index',
    },
    isFinal: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      field: 'is_final',
    },
    defaultKpiDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'default_kpi_days',
    },
  },
  {
    sequelize,
    tableName: 'stage',
    underscored: true,
    timestamps: true,
  }
);

export default Stage;
