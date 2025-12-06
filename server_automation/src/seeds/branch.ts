import { Utility } from '../types/request';
import logger from '../utils/logger';

const branchNames = [
  "Kentron", "Arabkir", "Malatia", "Erebuni", "Nork", "Davtashen",
  "Gyumri", "Vanadzor", "Abovyan", "Artashat",
  "Armavir", "Ejmiatsin", "Hrazdan", "Ijevan", "Gavar",
  "Martuni", "Kapan", "Sisian", "Yeghegnadzor", "Ashtarak",
];

export async function up(queryInterface: Utility) {
  try {
    const now = new Date();

    await queryInterface.bulkInsert(
      'branch',
      branchNames.map((name, index) => ({
        code: `BR-${String(index + 1).padStart(3, '0')}`,
        name,
        region: null,
        is_active: true,
        created_at: now,
        updated_at: now,
      }))
    );

    logger.info('Branch seeds inserted successfully');
  } catch (err) {
    logger.error('Error inserting branch seeds:', err);
    throw err;
  }
}

export async function down(queryInterface: Utility) {
  try {
    await queryInterface.bulkDelete('branch', {});
    logger.info('Branch seeds deleted successfully');
  } catch (err) {
    logger.error('Error deleting branch seeds:', err);
    throw err;
  }
}
