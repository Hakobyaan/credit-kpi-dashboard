// src/modules/analytic/router.ts
import { Router } from 'src/types/module';
import service from './service';

export const module: Router = {
  routes: [
    {
      method: 'GET',
      path: '/kpi/breaches',
      auth: false,
      handler: async ({ query }) => service.getKpiBreaches(query),
    },

    {
      method: 'GET',
      path: '/metrics/by-type',
      auth: false,
      handler: async ({ query }) => service.getLoansByType(query),
    },

    {
      method: 'GET',
      path: '/metrics/by-branch',
      auth: false,
      handler: async ({ query }) => service.getLoansByBranch(query),
    },
    {
      method: 'GET',
      path: '/metrics/stage-duration',
      auth: false,
      handler: async ({ query }) => service.getStageDuration(query),
    },

    {
      method: 'GET',
      path: '/',
      auth: false,
      handler: async ({ query }) => service.getAll(query),
    },
    {
      method: 'GET',
      path: '/:id',
      auth: false,
      handler: async ({ params }) => service.getOne(params),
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
    },
  ],
};
