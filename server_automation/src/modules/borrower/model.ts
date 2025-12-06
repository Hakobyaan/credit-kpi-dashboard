// src/modules/borrower/model.ts
import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../database';

export interface IBorrower {
  id: number;
  externalCode?: string | null;
  fullName: string;
  tin?: string | null;
  segment?: string | null;
  dateOfBirth?: Date | null;
}

export type BorrowerCreation = Optional<
  IBorrower,
  'id' | 'externalCode' | 'tin' | 'segment' | 'dateOfBirth'
>;

class Borrower extends Model<IBorrower, BorrowerCreation> implements IBorrower {
  public id!: number;
  public externalCode!: string | null;
  public fullName!: string;
  public tin!: string | null;
  public segment!: string | null;
  public dateOfBirth!: Date | null;
}

Borrower.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    externalCode: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'external_code',
    },
    fullName: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'full_name',
    },
    tin: {
      type: DataTypes.STRING(20),
      allowNull: true,
    },
    segment: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    dateOfBirth: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'date_of_birth',
    },
  },
  {
    sequelize,
    tableName: 'borrower',
    underscored: true,
    timestamps: true,
  }
);

export default Borrower;
