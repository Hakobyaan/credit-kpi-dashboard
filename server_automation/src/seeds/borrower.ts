import { Utility } from '../types/request';
import logger from '../utils/logger';

const names = [
  "Marat Hakobyan", "Vahram Karapetyan", "Narek Sargsyan", "Arman Martirosyan",
  "Samvel Petrosyan", "Volodia Gasparyan", "Ani Avetisyan", "Lilit Harutyunyan",
  "Gohar Grigoryan", "Mari Khachatryan"
];

function randomDate(start: Date, end: Date) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

export async function up(queryInterface: Utility) {
  const now = new Date();

  const rows = Array.from({
    length: 50 
  }).map((_, idx) => ({
    external_code: `CUST-${String(idx + 1).padStart(4, '0')}`,
    full_name: names[Math.floor(Math.random() * names.length)],
    tin: String(10000000 + Math.floor(Math.random() * 90000000)),
    segment: Math.random() > 0.5 ? 'Retail' : 'SME',
    date_of_birth: randomDate(new Date(1970, 0, 1), new Date(2005, 0, 1)),
    created_at: now,
    updated_at: now,
  }));

  try {
    await queryInterface.bulkInsert('borrower', rows);
    logger.info('Borrower seeds inserted');
  } catch (err) {
    logger.error('Error inserting borrower seeds:', err);
    throw err;
  }
}

export async function down(queryInterface: Utility) {
  try {
    await queryInterface.bulkDelete('borrower', {});
    logger.info('Borrower seeds deleted');
  } catch (err) {
    logger.error('Error deleting borrower seeds:', err);
    throw err;
  }
}
