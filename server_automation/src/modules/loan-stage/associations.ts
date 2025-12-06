// src/modules/loan-stage/association.ts
import LoanStage from './model';
import Loan from '../loan/model';
import Stage from '../stage/model';

// LoanStage -> Loan
LoanStage.belongsTo(Loan, {
  foreignKey: 'loanId',
  as: 'loan',
});

// LoanStage -> Stage
LoanStage.belongsTo(Stage, {
  foreignKey: 'stageId',
  as: 'stage',
});

