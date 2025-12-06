import { Utility } from '../types/request';
import logger from '../utils/logger';

const stageNames = [
  'Document Collection',
  'Initial Review',
  'Risk Assessment',
  'Committee Approval',
  'Signing',
  'Funding',
];

export async function up(queryInterface: Utility) {
  const now = new Date();

  await queryInterface.bulkInsert(
    'stage',
    stageNames.map((name, i) => ({
      code: `ST-${String(i + 1).padStart(3, '0')}`, // REQUIRED, NOT NULL, UNIQUE
      name,
      description: null,
      order_index: i + 1,                     // ✅ field: 'order_index'
      is_final: i === stageNames.length - 1,  // ✅ field: 'is_final'
      default_kpi_days: 3 + Math.floor(Math.random() * 4),
      created_at: now,
      updated_at: now,
    }))
  );

  logger.info('Stage seeds inserted');
}

export async function down(queryInterface: Utility) {
  await queryInterface.bulkDelete('stage', {});
  logger.info('Stage seeds deleted');
}
