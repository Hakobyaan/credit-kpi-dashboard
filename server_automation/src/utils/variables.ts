import { envVariable } from '../helper/env';

export const NODE_ENV = envVariable('NODE_ENV') as string;

export const EXTENSION = NODE_ENV === 'production' ? 'js' : 'ts';

export const DB_URL = envVariable('DB_URL') as string;
export const PORT = envVariable('PORT') as number;