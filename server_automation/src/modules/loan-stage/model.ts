// src/modules/loan-stage/model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../database';

export type StageStatus = 'pending' | 'in_progress' | 'completed' | 'canceled';

export interface ILoanStage {
  id: number;
  loanId: number;
  stageId: number;
  status: StageStatus;
  startedAt: Date;
  completedAt?: Date | null;
  actualDurationDays?: number | null;
  allowedKpiDays?: number | null;
  breachedKpi?: boolean | null;
  breachByDays?: number | null;
}

export type LoanStageCreation = Optional<
  ILoanStage,
  | 'id'
  | 'status'
  | 'completedAt'
  | 'actualDurationDays'
  | 'allowedKpiDays'
  | 'breachedKpi'
  | 'breachByDays'
>;

class LoanStage
  extends Model<ILoanStage, LoanStageCreation>
  implements ILoanStage
{
  public id!: number;
  public loanId!: number;
  public stageId!: number;
  public status!: StageStatus;
  public startedAt!: Date;
  public completedAt!: Date | null;
  public actualDurationDays!: number | null;
  public allowedKpiDays!: number | null;
  public breachedKpi!: boolean | null;
  public breachByDays!: number | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

LoanStage.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    loanId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'loan_id',
    },
    stageId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'stage_id',
    },
    status: {
      type: DataTypes.ENUM('pending', 'in_progress', 'completed', 'canceled'),
      allowNull: false,
      defaultValue: 'in_progress',
    },
    startedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'started_at',
    },
    completedAt: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'completed_at',
    },
    actualDurationDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'actual_duration_days',
    },
    allowedKpiDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'allowed_kpi_days',
    },
    breachedKpi: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      field: 'breached_kpi',
    },
    breachByDays: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'breach_by_days',
    },
  },
  {
    sequelize,
    tableName: 'loan_stage',
    underscored: true,
    timestamps: true,
  }
);

export default LoanStage;
