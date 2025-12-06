// src/modules/branch/association.ts
import Branch from './model';
import Loan from '../loan/model';
import StageKPI from '../stage-kpi/model';
import Analytic from '../analytic/model';

Branch.hasMany(Loan, {
  foreignKey: 'branchId',
  as: 'loans',
});

Branch.hasMany(StageKPI, {
  foreignKey: 'branchId',
  as: 'stageKpis',
});

Branch.hasMany(Analytic, {
  foreignKey: 'branchId',
  as: 'analytics',
});
