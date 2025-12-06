// src/modules/stage-kpi/association.ts
import StageKPI from './model';
import Stage from '../stage/model';
import LoanType from '../loan-type/model';
import Branch from '../branch/model';

StageKPI.belongsTo(Stage, {
  foreignKey: 'stageId',
  as: 'stage',
});

StageKPI.belongsTo(LoanType, {
  foreignKey: 'loanTypeId',
  as: 'loanType',
});

StageKPI.belongsTo(Branch, {
  foreignKey: 'branchId',
  as: 'branch',
});
