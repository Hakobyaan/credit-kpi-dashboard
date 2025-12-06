// src/seeds/creditConveyorExcel.ts
import path from 'path';
import * as XLSX from 'xlsx';
import { Utility } from '../../types/request';
import logger from '../../utils/logger';
import { sequelize } from '../../database';

type RawRow = {
  ApplicationID: string;
  ClientID: string;
  Product: string;
  Branch: string;
  Status: string;
  ApplicationDate: Date | string;
  Phase1_Start?: Date | string | null;
  Phase1_End?: Date | string | null;
  Phase2_Start?: Date | string | null;
  Phase2_End?: Date | string | null;
  Phase3_Start?: Date | string | null;
  Phase3_End?: Date | string | null;
  FinalDecisionDate?: Date | string | null;
};

function toDate(val: Date | string | undefined | null): Date | null {
  if (!val) return null;
  if (val instanceof Date) return val;
  const parsed = new Date(val);
  return isNaN(parsed.getTime()) ? null : parsed;
}

function diffDays(a: Date | null, b: Date | null): number | null {
  if (!a || !b) return null;
  const diffMs = b.getTime() - a.getTime();
  return Math.round(diffMs / (1000 * 60 * 60 * 24));
}

// map Excel status to our enum
function mapStatus(status: string): string {
  const s = status.toLowerCase().trim();

  if (s === 'new') return 'draft';
  if (s === 'in process') return 'in_process';
  if (s === 'approved') return 'approved';
  if (s === 'rejected') return 'rejected';
  if (s === 'canceled') return 'rejected';
  if (s === 'disbursed') return 'disbursed';
  if (s === 'closed') return 'closed';

  // fallback
  return 'draft';
}

export async function up(queryInterface: Utility) {
  try {
    const now = new Date();

    const workbookPath = path.resolve(
      __dirname,
      '../../data/CreditConveyor_Data.xlsx'
    );
    const wb = XLSX.readFile(workbookPath);
    const sheetName = wb.SheetNames[0]; // "CreditConveyorTest"
    const sheet = wb.Sheets[sheetName];

    const rawRows = XLSX.utils.sheet_to_json<RawRow>(sheet, {
      defval: null,
    });

    if (!rawRows.length) {
      logger.warn('No rows found in Excel file');
      return;
    }

    logger.info(`Excel rows loaded: ${rawRows.length}`);

    await queryInterface.bulkDelete('loan_stage', {});
    await queryInterface.bulkDelete('stage_kpi', {});
    await queryInterface.bulkDelete('loan', {});
    await queryInterface.bulkDelete('stage', {});
    await queryInterface.bulkDelete('loan_type', {});
    await queryInterface.bulkDelete('borrower', {});
    await queryInterface.bulkDelete('branch', {});

    logger.info('Old data cleared');

    const branchSet = new Set<string>();
    const productSet = new Set<string>();
    const clientSet = new Set<string>();

    for (const row of rawRows) {
      if (row.Branch) branchSet.add(row.Branch);
      if (row.Product) productSet.add(row.Product);
      if (row.ClientID) clientSet.add(row.ClientID);
    }

    const branches = Array.from(branchSet);
    const products = Array.from(productSet);
    const clients = Array.from(clientSet);

    await queryInterface.bulkInsert(
      'branch',
      branches.map((name, idx) => ({
        code: `BR-${String(idx + 1).padStart(3, '0')}`,
        name,
        region: null,
        is_active: true,
        created_at: now,
        updated_at: now,
      }))
    );
    logger.info(`Inserted ${branches.length} branches from Excel`);

    // branch map (name -> id)
    const branchRows: { id: number; name: string }[] = (
      await queryInterface.sequelize.query(`SELECT id, name FROM branch`)
    )[0] as Utility;
    const branchIdByName = new Map<string, number>();
    for (const b of branchRows) {
      branchIdByName.set(b.name, b.id);
    }

    // 5) Loan types (product)
    await queryInterface.bulkInsert(
      'loan_type',
      products.map((name, idx) => ({
        code: `LT-${String(idx + 1).padStart(3, '0')}`,
        name,
        description: null,
        created_at: now,
        updated_at: now,
      }))
    );
    logger.info(`Inserted ${products.length} loan types from Excel`);

    const loanTypeRows: { id: number; name: string }[] = (
      await queryInterface.sequelize.query(
        `SELECT id, name FROM loan_type`
      )
    )[0] as Utility;
    const loanTypeIdByName = new Map<string, number>();
    for (const t of loanTypeRows) {
      loanTypeIdByName.set(t.name, t.id);
    }

    // 6) Borrowers (client)
    await queryInterface.bulkInsert(
      'borrower',
      clients.map((clientId, _idx) => ({
        external_code: clientId,
        full_name: `Client ${clientId}`,
        tin: null,
        segment: null,
        date_of_birth: null,
        created_at: now,
        updated_at: now,
      }))
    );
    logger.info(`Inserted ${clients.length} borrowers from Excel`);

    const borrowerRows: { id: number; external_code: string }[] = (
      await queryInterface.sequelize.query(
        `SELECT id, external_code FROM borrower`
      )
    )[0] as Utility;
    const borrowerIdByCode = new Map<string, number>();
    for (const c of borrowerRows) {
      borrowerIdByCode.set(c.external_code, c.id);
    }

    // 7) Stage definitions (Phase 1/2/3)
    const stageDefs = [
      {
        code: 'PHASE1', name: 'Phase 1', order_index: 1 
      },
      {
        code: 'PHASE2', name: 'Phase 2', order_index: 2 
      },
      {
        code: 'PHASE3', name: 'Phase 3', order_index: 3 
      },
    ];

    await queryInterface.bulkInsert(
      'stage',
      stageDefs.map((s, idx) => ({
        code: s.code,
        name: s.name,
        description: null,
        order_index: s.order_index,
        is_final: idx === stageDefs.length - 1,
        default_kpi_days: 3,
        created_at: now,
        updated_at: now,
      }))
    );
    logger.info('Stages (Phase 1/2/3) inserted');

    const stageRows: { id: number; code: string }[] = (
      await queryInterface.sequelize.query(
        `SELECT id, code FROM stage ORDER BY order_index`
      )
    )[0] as Utility;
    const stageIdByCode = new Map<string, number>();
    for (const s of stageRows) {
      stageIdByCode.set(s.code, s.id);
    }

    // 8) Generic KPI per stage (no branch/type specifics)
    const stageKpiItems = stageRows.map((s) => ({
      stage_id: s.id,
      loan_type_id: null,
      branch_id: null,
      kpi_days: 3,
      created_at: now,
      updated_at: now,
    }));

    await queryInterface.bulkInsert('stage_kpi', stageKpiItems);
    logger.info('Stage KPI seeds inserted (generic per stage)');

    const loanItems: Utility[] = [];

    for (const row of rawRows) {
      const applicationId = row.ApplicationID;
      const clientId = row.ClientID;
      const product = row.Product;
      const branchName = row.Branch;

      if (!applicationId || !clientId || !product || !branchName) {
        continue;
      }

      const borrowerId = borrowerIdByCode.get(clientId);
      const loanTypeId = loanTypeIdByName.get(product);
      const branchId = branchIdByName.get(branchName);

      if (!borrowerId || !loanTypeId || !branchId) {
        logger.warn(
          `Skipping row ${applicationId}: missing FK borrower/loanType/branch`
        );
        continue;
      }

      const appDt = toDate(row.ApplicationDate);

      loanItems.push({
        external_id: applicationId,
        borrower_id: borrowerId,
        branch_id: branchId,
        loan_type_id: loanTypeId,
        amount: 0,
        currency: 'AMD',
        application_dt: appDt,
        approval_dt: toDate(row.FinalDecisionDate),
        disbursement_dt: null,
        status: mapStatus(row.Status || ''),
        current_stage_id: null,
        created_at: now,
        updated_at: now,
      });
    }

    await queryInterface.bulkInsert('loan', loanItems);
    logger.info(`Inserted ${loanItems.length} loans from Excel`);

    const loanRows: { id: number; external_id: string }[] = (
      await queryInterface.sequelize.query(
        `SELECT id, external_id FROM loan`
      )
    )[0] as Utility;
    const loanIdByExternalId = new Map<string, number>();
    for (const l of loanRows) {
      loanIdByExternalId.set(l.external_id, l.id);
    }

    // 10) LoanStage rows from Phase*_Start / Phase*_End
    const loanStageItems: Utility[] = [];

    for (const row of rawRows) {
      const applicationId = row.ApplicationID;
      const loanId = loanIdByExternalId.get(applicationId);
      if (!loanId) continue;

      const phases = [
        {
          code: 'PHASE1',
          start: toDate(row.Phase1_Start),
          end: toDate(row.Phase1_End),
        },
        {
          code: 'PHASE2',
          start: toDate(row.Phase2_Start),
          end: toDate(row.Phase2_End),
        },
        {
          code: 'PHASE3',
          start: toDate(row.Phase3_Start),
          end: toDate(row.Phase3_End),
        },
      ];

      for (const phase of phases) {
        if (!phase.start || !phase.end) continue;

        const stageId = stageIdByCode.get(phase.code);
        if (!stageId) continue;

        const actual = diffDays(phase.start, phase.end);
        const allowed = 3;
        const breached =
          actual !== null && allowed !== null ? actual > allowed : null;
        const breachBy =
          actual !== null && allowed !== null ? Math.max(actual - allowed, 0) : null;

        loanStageItems.push({
          loan_id: loanId,
          stage_id: stageId,
          status: 'completed',
          started_at: phase.start,
          completed_at: phase.end,
          actual_duration_days: actual,
          allowed_kpi_days: allowed,
          breached_kpi: breached,
          breach_by_days: breachBy,
          created_at: now,
          updated_at: now,
        });
      }
    }

    if (loanStageItems.length) {
      await queryInterface.bulkInsert('loan_stage', loanStageItems);
    }

    logger.info(`Inserted ${loanStageItems.length} loan_stage records from Excel`);

    logger.info('Excel-based seed (credit conveyor) completed ✔');
  } catch (err) {
    logger.error('Error in Excel-based seed:', err);
    throw err;
  }
}

export async function down(queryInterface: Utility) {
  await queryInterface.bulkDelete('loan_stage', {});
  await queryInterface.bulkDelete('stage_kpi', {});
  await queryInterface.bulkDelete('loan', {});
  await queryInterface.bulkDelete('stage', {});
  await queryInterface.bulkDelete('loan_type', {});
  await queryInterface.bulkDelete('borrower', {});
  await queryInterface.bulkDelete('branch', {});
  logger.info('Excel-based seed reverted');
}
(async () => {
  try {
    logger.info('[ExcelSeed] Connecting to database...');
    await sequelize.authenticate();
    logger.info('[ExcelSeed] Database connected.');

    const queryInterface = sequelize.getQueryInterface();

    logger.info('[ExcelSeed] Running Excel-based seed...');
    await up(queryInterface);

    logger.info('[ExcelSeed] Excel-based seed completed successfully ✔');
    process.exit(0);
  } catch (err) {
    logger.error('[ExcelSeed] Fatal error during Excel seed:', err);
    process.exit(1);
  }
})();