import { sequelize } from '../database';
import logger from '../utils/logger';

// seeds
import { up as seedBranch } from './branch';
import { up as seedBorrower } from './borrower';
import { up as seedLoanType } from './loanType';
import { up as seedStage } from './stage';
import { up as seedStageKpi } from './stageKpi';
import { up as seedLoan } from './loan';
import { up as seedLoanStage } from './loanStage';

export async function runSeeds() {
  try {
    logger.info('Connecting to DB...');
    await sequelize.authenticate();

    const qi = sequelize.getQueryInterface();

    logger.info('Seeding: Branch');
    await seedBranch(qi);

    logger.info('Seeding: Borrower');
    await seedBorrower(qi);

    logger.info('Seeding: Loan Types');
    await seedLoanType(qi);

    logger.info('Seeding: Stages');
    await seedStage(qi);

    logger.info('Seeding: Stage KPI');
    await seedStageKpi(qi);

    logger.info('Seeding: Loans');
    await seedLoan(qi);

    logger.info('Seeding: Loan Stage History');
    await seedLoanStage(qi);

    logger.info('ALL SEEDS COMPLETED SUCCESSFULLY ✔✔✔');
  } catch (error) {
    logger.error('SEED ERROR:', error);
  }
}

runSeeds().catch((error) => {
  logger.error('Fatal error during seeding:', error);
});
