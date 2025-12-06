import { Attributes, Includeable, Model, ModelStatic } from 'sequelize';
import { MakeNullishOptional } from 'sequelize/lib/utils';

export class CoreRepository<M extends Model> {
  protected model: ModelStatic<M>;

  constructor(model: ModelStatic<M>) {
    this.model = model;
  }

  public create(data: MakeNullishOptional<M["_creationAttributes"]>, options: object) {
    return this.model.create(data, {
      ...options
    });
  }

  public update(filter: Record<string, unknown>, data: Partial<M>) {
    return this.model.update(data, {
      where: filter as Attributes<M>
    });
  }

  public delete(filter: Record<string, unknown>) {
    return this.model.destroy({
      where: filter as Attributes<M>
    });
  }

  public getOne(filter: Record<string, unknown>, include: Includeable[] = []) {
    return this.model.findOne({
      where: filter as Attributes<M>,
      include
    });
  }


  public getAll(filter: Record<string, unknown>, include: Includeable[] = [], options: Record<string, unknown> = {}) {
    return this.model.findAll({
      where: filter as Attributes<M>,
      include,
      order: [['createdAt', 'DESC']],
      ...options,
    });
  }

  public async getList(filter: Record<string, unknown>, include: Includeable[] = [], options: Record<string, unknown> = {}) {
    const [data, total] = await Promise.all([
      this.model.findAll({
        where: filter as Attributes<M>,
        include,
        order: [['createdAt', 'DESC']],
        ...options,
      }),
      this.model.count({
        where: filter as Attributes<M>,
        include,
        distinct: true,
        col: 'id',
      }),
    ]);
    
    return {
      data, total
    };
  }


}