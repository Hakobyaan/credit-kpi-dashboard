// src/modules/stage/association.ts
import Stage from './model';
import LoanStage from '../loan-stage/model';
import StageKPI from '../stage-kpi/model';
import Loan from '../loan/model';

Stage.hasMany(LoanStage, {
  foreignKey: 'stageId',
  as: 'loanStages',
});

Stage.hasMany(StageKPI, {
  foreignKey: 'stageId',
  as: 'stageKpis',
});

// current stage on Loan
Stage.hasMany(Loan, {
  foreignKey: 'currentStageId',
  as: 'currentStageLoans',
});
