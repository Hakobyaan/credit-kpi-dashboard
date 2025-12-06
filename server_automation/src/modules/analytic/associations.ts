
// src/modules/analytic/association.ts
import Analytic from './model';
import Branch from '../branch/model';
import LoanType from '../loan-type/model';

Analytic.belongsTo(Branch, {
  foreignKey: 'branchId',
  as: 'branch',
});

Analytic.belongsTo(LoanType, {
  foreignKey: 'loanTypeId',
  as: 'loanType',
});
