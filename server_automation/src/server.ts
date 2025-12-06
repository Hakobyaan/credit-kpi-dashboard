import { config } from 'dotenv';
config();

import express, { json, NextFunction, Router, urlencoded } from 'express';
import type { Router as InternalRouter, MutatedRequest, MutatedResponse} from './types/module';
import cors from 'cors';
import fs from 'node:fs';
import path from 'node:path';
import morgan from 'morgan';
import logger from './utils/logger';
import { getAsArray } from './utils/array';
import { AppError } from './utils/errors';
import { SingleRoute, RequestMethodsLow, MiddlewareHandler } from './types/module';
import { Utility } from './types/request';
import coreMiddlewares from './core/middleware';
import { EXTENSION } from './utils/variables';
import { convertModuleToRoute } from './utils/convertor';
import { handleFileUpload } from './upload';
import archiver from 'archiver';


class Server {
  public server = express();
  private modules: { name: string, path: string }[] = [];
  private readonly router: Router = Router();

  constructor() {
    this.config();
    this.routes();
  }

  private config(): void {
    this.storages();
    this.server.use(cors({
      origin: 'http://localhost:3000',
      methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'Origin', 'X-Auth-Token', 'timezone'],
      exposedHeaders: ['Content-Type', 'Authorization', 'Origin', 'X-Auth-Token', 'timezone'],
      credentials: false,
      optionsSuccessStatus: 204,
    }));

    this.server.get('/image/:img', (req, res) => {
      res.sendFile(path.join(__dirname, 'store', req.params.img as unknown as string));
    });

    this.server.use(handleFileUpload, (_req, _res, next) => next());
    this.server.use(urlencoded({
      extended: false 
    }));
    this.server.use(json({
      limit: '100mb',
    }));
    this.server.use(morgan('dev'));
    this.server.use(this.router);
  }

  private storages() {
    if (!fs.existsSync(path.join(__dirname, 'store'))) {
      fs.mkdirSync(path.join(__dirname, 'store'));
      logger.info('File storage created successfully.');
    }
  }

  private async loadModules (): Promise<void> {
    const modulesUrl = `${__dirname}/modules/`;
    const folders = fs.readdirSync(modulesUrl).filter((folder) => !folder.startsWith('.'));
    folders.forEach((module) => {
      const routerPath = path.join(__dirname, 'modules', module, `router.${EXTENSION}`);
      if(fs.existsSync(routerPath)) {
        this.modules.push({
          name: module,
          path: routerPath,
        });
      } else {
        logger.error('Router path not fount path: ' + routerPath);
      }
    });
  }

  private async signRoutes() {
    for await (const moduleObj of this.modules) {
      const { module }: { module: InternalRouter } & Utility = await require(moduleObj.path);
      const moduleRouter = Router();
      if (module.middleware) moduleRouter.use(module.middleware);
      module.routes.forEach((route: SingleRoute) => {
        const { method, path, actions } = this.createRoute(route);
        moduleRouter[method](path, actions);
      });
      const modulePath = module.path && module.path !== '' ? module.path : `/${convertModuleToRoute(moduleObj.name)}`;
      this.router.use(modulePath, moduleRouter);
    }
  }

  private requestHandlerWrapper(handler: Utility) {
    return async function (_req: MutatedRequest, res: MutatedResponse, next: NextFunction) {
      try {
        // eslint-disable-next-line prefer-spread, prefer-rest-params
        const data = await handler.apply(null, arguments);
        if (data instanceof AppError) {
          return res.status(400).send(data.error);
        }
        res.result = data;
        next();
      } catch (err: Utility) {
        logger.error(err.message);
        next(err);
      }
    };
  }

  private createRoute(route: SingleRoute) {
    const method: RequestMethodsLow = route.method.toLowerCase() as RequestMethodsLow;
    const actions: Utility | MiddlewareHandler[][] = [];
    const responseFunction: MiddlewareHandler = async (req, res: MutatedResponse): Promise<void> => {
      if (req.path.includes('download')) {
        if (res.result.length === 1) {
          res.setHeader('Content-Type', 'image/jpeg');
          return res.download(path.join(__dirname, 'store', res.result[0]));
        } else {
          const archive = archiver('zip', {
            zlib: {
              level: 9 
            } 
          });

          res.setHeader('Content-Type', 'application/zip');
          res.setHeader('Content-Disposition', 'attachment; filename=files.zip');
          archive.pipe(res);

          res.result.forEach((file: string) => {
            const filePath = path.join(__dirname, 'store', file);
            archive.file(filePath, {
              name: file 
            });
          });

          await archive.finalize();

        }
      } else {
        res.send({
          data: res.result,
        });
      }
    };
  
    let middlewares: Utility[] = [];

    if (route.auth === undefined) {
      middlewares.push(coreMiddlewares.checkToken);
      // middlewares.push(coreMiddlewares.authentication);
    }

    const wrappedMiddlewares = getAsArray(route.middleware).map((middleware): MiddlewareHandler => async function (req, res, next) {
      try {
        await middleware(req, res, next);
        next();
      } catch (err: Utility) {
        res.status(err.status || 514).send(err);
      }
    });
  
    middlewares = [...middlewares, ...wrappedMiddlewares];
  
    actions.push(getAsArray(route.preRequest));
    actions.push(getAsArray(route.validators));
    actions.push(getAsArray(middlewares));
    actions.push(getAsArray(this.requestHandlerWrapper(route.handler)));
    actions.push(getAsArray(responseFunction));
    actions.push(getAsArray(route.postRequest));
  
    return {
      method,
      path: route.path,
      actions: actions.flat(),
    };
  }

  private routes(): void {
    this.loadModules().then(() => this.signRoutes());
  }

}

export default new Server().server;