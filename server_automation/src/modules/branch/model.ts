// src/modules/branch/model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../database';

export interface IBranch {
  id: number;
  code: string;
  name: string;
  region?: string | null;
  isActive: boolean;
}

export type BranchCreation = Optional<IBranch, 'id' | 'region' | 'isActive'>;

class Branch extends Model<IBranch, BranchCreation> implements IBranch {
  public id!: number;
  public code!: string;
  public name!: string;
  public region!: string | null;
  public isActive!: boolean;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Branch.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    code: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: true,
    },
    name: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    region: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true,
      field: 'is_active',
    },
  },
  {
    sequelize,
    tableName: 'branch',
    underscored: true,
    timestamps: true,
  }
);

export default Branch;
