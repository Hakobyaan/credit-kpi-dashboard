import { Sequelize } from 'sequelize';
import fs from 'node:fs';
import logger from './utils/logger';
import { DB_URL } from './utils/variables';

class Database {
  public connection: Sequelize;
  private modules: string[];

  constructor() {
    this.init();
  }

  private async init() {
    try {
      this.connection = new Sequelize(DB_URL, {
        logging: false,
        sync: {
          alter: true,
          force: true, 
        },
      });
      await this.connection.authenticate();
      await this.sync();
      logger.info('Connection has been established successfully.');
    } catch (error) {
      logger.error('Unable to connect to the database:', error);
    }
  }

  private async loadModels() {
    const modules = `${__dirname}/modules`;
    const models = fs.readdirSync(modules).filter(x => !x.includes('.'));
    this.modules = models;
    models.map(async (model) => {
      await require(`${modules}/${model}/model`);
    });
    logger.info('Database Models loaded');
  }

  private async loadAssociations() {
    await require(`${__dirname}/core/associations`);
    logger.info('Database Associations loaded');
  }

  private async sync() {
    const syncConfig = {
      force: false, alter: true //! set force true, to clear and recreate all tables
    };
    await this.loadModels();
    await this.loadAssociations();
    await this.connection.sync(syncConfig);
    logger.info(`Database synced. ${syncConfig.alter ? 'ALTER' : ''} ${syncConfig.force ? 'FORCE' : ''}`);
  }
}

export const sequelize = new Database().connection;
