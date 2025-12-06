import logger from '../utils/logger';
import { Utility } from '../types/request';

export async function up(queryInterface: Utility) {
  const stages = await queryInterface.sequelize.query(`SELECT id FROM stage`);
  const loanTypes = await queryInterface.sequelize.query(`SELECT id FROM loan_type`);
  const branches = await queryInterface.sequelize.query(`SELECT id FROM branch`);

  const stageRows = stages[0] as { id: number }[];
  const typeRows = loanTypes[0] as { id: number }[];
  const branchRows = branches[0] as { id: number }[];

  const now = new Date();

  const items = Array.from({
    length: 10 
  }).map(() => ({
    stage_id: stageRows[Math.floor(Math.random() * stageRows.length)].id,
    loan_type_id: typeRows[Math.floor(Math.random() * typeRows.length)].id,
    branch_id: branchRows[Math.floor(Math.random() * branchRows.length)].id,
    kpi_days: 2 + Math.floor(Math.random() * 5),
    created_at: now,
    updated_at: now,
  }));

  await queryInterface.bulkInsert('stage_kpi', items);
  logger.info('StageKPI seeds inserted');
}

export async function down(queryInterface: Utility) {
  await queryInterface.bulkDelete('stage_kpi', {});
  logger.info('StageKPI seeds deleted');
}
