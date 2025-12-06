import { Router } from 'src/types/module';
import service from './service';
export const module: Router = {
  routes:[
    {
      method: 'GET',
      path: '/branch',
      auth: false,
      handler: async () => service.getAll({
        attributes: ['id', 'name'],
        order: [['name', 'ASC']]
      })
    },
    {
      method: 'GET',
      path: '/',
      auth: false,
      handler: async ({ query }) => service.getAll(query),
    },
    {
      method: 'POST',
      path: '/',
      handler: async ({ body }) => service.create(body),
    },
    {
      method: 'PUT',
      path: '/:id',
      handler: async ({ params, body }) => service.update(params, body),
    },
    {
      method: 'DELETE',
      path: '/:id',
      handler: async ({ params }) => service.delete(params),
    }
  ]
};
