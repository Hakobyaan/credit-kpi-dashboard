// src/modules/loan/model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../database';

export type LoanStatus =
  | 'draft'
  | 'in_process'
  | 'approved'
  | 'rejected'
  | 'disbursed'
  | 'closed';

export interface ILoan {
  id: number;
  externalId?: string | null;
  borrowerId: number;
  branchId: number;
  loanTypeId: number;
  amount: string;
  currency: string;
  applicationDt: Date;
  approvalDt?: Date | null;
  disbursementDt?: Date | null;
  status: LoanStatus;
  currentStageId?: number | null;
}

export type LoanCreation = Optional<
  ILoan,
  'id' | 'externalId' | 'approvalDt' | 'disbursementDt' | 'currentStageId'
>;

class Loan extends Model<ILoan, LoanCreation> implements ILoan {
  public id!: number;
  public externalId!: string | null;
  public borrowerId!: number;
  public branchId!: number;
  public loanTypeId!: number;
  public amount!: string;
  public currency!: string;
  public applicationDt!: Date;
  public approvalDt!: Date | null;
  public disbursementDt!: Date | null;
  public status!: LoanStatus;
  public currentStageId!: number | null;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Loan.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    externalId: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'external_id',
    },
    borrowerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'borrower_id',
    },
    branchId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'branch_id',
    },
    loanTypeId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: 'loan_type_id',
    },
    amount: {
      type: DataTypes.DECIMAL(18, 2),
      allowNull: false,
    },
    currency: {
      type: DataTypes.STRING(3),
      allowNull: false,
      defaultValue: 'AMD',
    },
    applicationDt: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: 'application_dt',
    },
    approvalDt: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'approval_dt',
    },
    disbursementDt: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'disbursement_dt',
    },
    status: {
      type: DataTypes.ENUM(
        'draft',
        'in_process',
        'approved',
        'rejected',
        'disbursed',
        'closed'
      ),
      allowNull: false,
    },
    currentStageId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'current_stage_id',
    },
  },
  {
    sequelize,
    tableName: 'loan',
    underscored: true,
    timestamps: true,
  }
);

export default Loan;
