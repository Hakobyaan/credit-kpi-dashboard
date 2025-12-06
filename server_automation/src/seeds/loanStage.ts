import { Utility } from '../types/request';
import logger from '../utils/logger';

function addDays(d: Date, n: number) {
  const nd = new Date(d);
  nd.setDate(nd.getDate() + n);
  return nd;
}

export async function up(queryInterface: Utility) {
  const loans = await queryInterface.sequelize.query(
    `SELECT id, application_dt FROM loan ORDER BY id`
  );
  const stages = await queryInterface.sequelize.query(
    `SELECT id, order_index FROM stage ORDER BY order_index`
  );

  const loanRows = loans[0] as { id: number; application_dt: string }[];
  const stageRows = stages[0] as { id: number }[];

  const now = new Date();
  const result: Utility[] = [];

  for (const loan of loanRows) {
    let cursor = new Date(loan.application_dt);

    const stagesCount = 3 + Math.floor(Math.random() * 3);

    for (let i = 0; i < stagesCount && i < stageRows.length; i++) {
      const stage = stageRows[i];
      const duration = 1 + Math.floor(Math.random() * 5);
      const completed = addDays(cursor, duration);

      result.push({
        loan_id: loan.id,
        stage_id: stage.id,
        started_at: cursor,
        completed_at: completed,
        created_at: now,
        updated_at: now,
      });

      cursor = completed;
    }
  }

  await queryInterface.bulkInsert('loan_stage', result);
  logger.info('LoanStage seeds inserted');
}

export async function down(queryInterface: Utility) {
  await queryInterface.bulkDelete('loan_stage', {});
  logger.info('LoanStage seeds deleted');
}
