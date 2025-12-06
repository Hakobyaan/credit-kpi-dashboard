// src/modules/stage-kpi/model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../database';

export interface IStageKPI {
  id: number;
  stageId: number;
  loanTypeId?: number | null;
  branchId?: number | null;
  kpiDays: number;
}

export type StageKPICreation = Optional<
  IStageKPI,
  'id' | 'loanTypeId' | 'branchId'
>;

class StageKPI extends Model<IStageKPI, StageKPICreation> implements IStageKPI {
  public id!: number;
  public stageId!: number;
  public loanTypeId!: number | null;
  public branchId!: number | null;
  public kpiDays!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

StageKPI.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    stageId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'stage_id',
    },
    loanTypeId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'loan_type_id',
    },
    branchId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'branch_id',
    },
    kpiDays: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'kpi_days',
    },
  },
  {
    sequelize,
    tableName: 'stage_kpi',
    underscored: true,
    timestamps: true,
  }
);

export default StageKPI;
