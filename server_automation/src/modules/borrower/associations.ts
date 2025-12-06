// src/modules/borrower/association.ts
import Borrower from './model';
import Loan from '../loan/model';

Borrower.hasMany(Loan, {
  foreignKey: 'borrowerId',
  as: 'loans',
});
