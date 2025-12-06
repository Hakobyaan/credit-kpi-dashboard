import { Includeable, Model } from 'sequelize';
import { CoreRepository } from './repository';
import { Utility } from '../types/request';
import { ITransactionList } from 'src/types/module';
import { sequelize } from '../database';
import logger from '../utils/logger';

export class CoreService<M> {
  protected repository: CoreRepository<Model>;

  constructor(repository: CoreRepository<Model>) {
    this.repository = repository;
  }

  public async create(data: Partial<M>, include: Includeable[] = []): Promise<Utility> {
    return this.repository.create(data, {
      include
    });
  }

  public async delete(filter: Record<string, unknown>) {
    return this.repository.delete(filter);
  }

  public async update(filter: Record<string, unknown> = {}, data: Partial<M>) {
    return this.repository.update(filter, data);
  }

  public async getOne(filter: Record<string, unknown> = {}, include: Includeable[] = []) {
    return this.repository.getOne(filter, include);
  }

  public async getAll(filter: Record<string, unknown> = {}, include: Includeable[] = [], options: Record<string, unknown> = {}) {
    return this.repository.getAll(filter, include, options);
  }

  public async getList(filter: Record<string, unknown> = {}, include: Includeable[] = [], options: Record<string, unknown> = {}) {
    return this.repository.getList(filter, include, options);
  }
  
  public async createTransaction(tasks: ITransactionList[]) {
    return sequelize.transaction(async (trx) => {
      try {
        await Promise.all(
          tasks.map(({ cb, args }) => cb(trx, ...args, {
            transaction: trx
          }))
        );
        await trx.commit();
      } catch (error) {
        await trx.rollback();
        logger.error(error);
      }
    });
  }

}