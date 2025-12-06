import { CoreService } from '../../core/service';
import { Repository } from './repository';
import Model from './model';

const repository = new Repository(Model);

class Service extends CoreService<Model> {
  protected repository = repository;
}

export default new Service(repository);
