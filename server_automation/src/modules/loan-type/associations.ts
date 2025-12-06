// src/modules/loan-type/association.ts
import LoanType from './model';
import Loan from '../loan/model';
import StageKPI from '../stage-kpi/model';
import Analytic from '../analytic/model';

LoanType.hasMany(Loan, {
  foreignKey: 'loanTypeId',
  as: 'loans',
});

LoanType.hasMany(StageKPI, {
  foreignKey: 'loanTypeId',
  as: 'stageKpis',
});

LoanType.hasMany(Analytic, {
  foreignKey: 'loanTypeId',
  as: 'analytics',
});
