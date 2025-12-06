// src/modules/loan-type/model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../database';

export interface ILoanType {
  id: number;
  code: string;
  name: string;
  description?: string | null;
}

export type LoanTypeCreation = Optional<ILoanType, 'id' | 'description'>;

class LoanType extends Model<ILoanType, LoanTypeCreation> implements ILoanType {
  public id!: number;
  public code!: string;
  public name!: string;
  public description!: string | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

LoanType.init(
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
  },
  {
    sequelize,
    tableName: 'loan_type',
    underscored: true,
    timestamps: true,
  }
);

export default LoanType;
