// src/modules/analytic/model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../database';

export interface IAnalytic {
  id: number;
  snapshotDate: Date;
  branchId: number | null;
  loanTypeId: number | null;
  totalLoans: number;
  totalAmount: string;
  breachedLoans: number;
  avgStageDurationDays: string | null; // DECIMAL → string | null
  createdAt?: Date;
  updatedAt?: Date;
}

export type AnalyticCreation = Optional<
  IAnalytic,
  | 'id'
  | 'branchId'
  | 'loanTypeId'
  | 'totalLoans'
  | 'totalAmount'
  | 'breachedLoans'
  | 'avgStageDurationDays'
  | 'createdAt'
  | 'updatedAt'
>;


class Analytic
  extends Model<IAnalytic, AnalyticCreation>
  implements IAnalytic
{
  public id!: number;
  public snapshotDate!: Date;
  public branchId!: number | null;
  public loanTypeId!: number | null;
  public totalLoans!: number;
  public totalAmount!: string;
  public breachedLoans!: number;
  public avgStageDurationDays!: string | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Analytic.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    snapshotDate: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'snapshot_date',
    },
    branchId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'branch_id',
    },
    loanTypeId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'loan_type_id',
    },
    totalLoans: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: 'total_loans',
    },
    totalAmount: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
      defaultValue: 0,
      field: 'total_amount',
    },
    breachedLoans: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      field: 'breached_loans',
    },
    avgStageDurationDays: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      field: 'avg_stage_duration_days',
    },
  },
  {
    sequelize,
    tableName: 'analytic',
    underscored: true,
    timestamps: true,
  }
);

export default Analytic;
