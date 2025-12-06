import http from 'node:http';
import app from './server';
import './database';
import { PORT } from './utils/variables';
import logger from './utils/logger';

http.createServer(app).listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
});
