import { Utility } from '../types/request';
import logger from '../utils/logger';

const statuses = ['draft', 'in_process', 'approved', 'rejected', 'disbursed', 'closed'];

function randomDate(start: Date, end: Date) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

export async function up(queryInterface: Utility) {
  const borrowers = await queryInterface.sequelize.query(`SELECT id FROM borrower`);
  const branches = await queryInterface.sequelize.query(`SELECT id FROM branch`);
  const loanTypes = await queryInterface.sequelize.query(`SELECT id FROM loan_type`);

  const borrowerRows = borrowers[0] as { id: number }[];
  const branchRows = branches[0] as { id: number }[];
  const typeRows = loanTypes[0] as { id: number }[];

  const now = new Date();

  const items = Array.from({
    length: 200 
  }).map(() => ({
    borrower_id: borrowerRows[Math.floor(Math.random() * borrowerRows.length)].id,
    branch_id: branchRows[Math.floor(Math.random() * branchRows.length)].id,
    loan_type_id: typeRows[Math.floor(Math.random() * typeRows.length)].id,
    external_id: `LN-${Math.floor(Math.random() * 999999)}`,
    amount: 500_000 + Math.floor(Math.random() * 5_000_000),
    currency: 'AMD',
    application_dt: randomDate(new Date(2024, 0, 1), new Date()),
    approval_dt: null,
    disbursement_dt: null,
    status: statuses[Math.floor(Math.random() * statuses.length)],
    current_stage_id: null,
    created_at: now,
    updated_at: now,
  }));

  await queryInterface.bulkInsert('loan', items);
  logger.info('Loan seeds inserted');
}

export async function down(queryInterface: Utility) {
  await queryInterface.bulkDelete('loan', {});
  logger.info('Loan seeds deleted');
}
