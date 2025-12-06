import { DataTypes, Model, Optional } from 'sequelize';
import { sequelize } from '../../database';

interface IImport {
  id: number;
}

class Import extends Model<IImport, Optional<IImport, 'id'>> implements IImport {
  public id!: number;
}

Import.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  }
}, { 
  sequelize, tableName: 'import'
});

export default Import;
