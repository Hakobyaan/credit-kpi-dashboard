import { Router } from 'src/types/module';
import service from './service';
export const module: Router = {
  routes:[
    {
      method: 'GET',
      path: '/:id',
      handler: async ({ params }) => service.getOne(params),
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
