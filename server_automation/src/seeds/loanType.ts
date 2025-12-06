import { Utility } from '../types/request';
import logger from '../utils/logger';

const loanTypes = [
  "Consumer Loan",
  "Credit Line",
  "Mortgage",
  "Auto Loan",
  "Business Loan",
  "Agri Loan"
];

export async function up(queryInterface: Utility) {
  const now = new Date();

  await queryInterface.bulkInsert(
    'loan_type',
    loanTypes.map((name, index) => ({
      code: `LT-${String(index + 1).padStart(3, '0')}`,
      name,
      description: null,
      created_at: now,
      updated_at: now,
    }))
  );

  logger.info('LoanType seeds inserted');
}

export async function down(queryInterface: Utility) {
  await queryInterface.bulkDelete('loan_type', {});
}
