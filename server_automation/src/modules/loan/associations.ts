// src/modules/loan/association.ts
import Loan from './model';
import Borrower from '../borrower/model';
import Branch from '../branch/model';
import LoanType from '../loan-type/model';
import Stage from '../stage/model';
import LoanStage from '../loan-stage/model';

Loan.belongsTo(Borrower, {
  foreignKey: 'borrowerId',
  as: 'borrower',
});

Loan.belongsTo(Branch, {
  foreignKey: 'branchId',
  as: 'branch',
});

Loan.belongsTo(LoanType, {
  foreignKey: 'loanTypeId',
  as: 'loanType',
});

Loan.belongsTo(Stage, {
  foreignKey: 'currentStageId',
  as: 'currentStage',
});

Loan.hasMany(LoanStage, {
  foreignKey: 'loanId',
  as: 'stages',
});