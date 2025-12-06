import type { JwtPayload } from 'jsonwebtoken';
import type { Request, Response, NextFunction } from 'express';
import { getAsArray } from 'src/utils/array';
import { Utility } from './request';


export type RequestMethods = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
export type RequestMethodsLow = 'get' | 'post' | 'put' | 'patch' | 'delete';

export interface MutatedResponse extends Response {
  result?: Utility;
}

export interface MutatedRequest<T = Utility> extends Request {
  client?: Utility | JwtPayload;
  user?: Utility;
  token: string;
  nestedQuery?: NestedArray;
  payload?: Utility;
  meta: Record<string, Utility>;
  body: T;
  uploaded?: Utility;
  pagination?: Record<string, number>;
}
// ? Rote service handler;
export type RequestHandler<A, R> = (...args: A[]) => Promise<R>;

// ? Route and module Middlewares handler;
export type MiddlewareHandler = (req: MutatedRequest, res: Response, next: NextFunction) => Promise<void> | void;

// ? Single route moduel with generic types
export interface IRoute<A, R> {
  handler: RequestHandler<A, R>;
  path: string;
  middleware?: MiddlewareHandler | MiddlewareHandler[];
  method: RequestMethods;
  validators?: MiddlewareHandler | MiddlewareHandler[];
  preRequest?: MiddlewareHandler | MiddlewareHandler[];
  postRequest?: MiddlewareHandler | MiddlewareHandler[];
  auth?: boolean;
  permissions?: string[];
}

export interface SingleRoute<T = Utility> {
  handler: (req: MutatedRequest<T>, res: Response, next: NextFunction) => Promise<unknown> | unknown;
  path: string;
  middleware?: MiddlewareHandler | MiddlewareHandler[];
  method: RequestMethods;
  validators?: MiddlewareHandler | MiddlewareHandler[];
  preRequest?: MiddlewareHandler | MiddlewareHandler[];
  postRequest?: MiddlewareHandler | MiddlewareHandler[];
  auth?: boolean;
  permissions?: string[];
}

export interface Router<T = Utility> {
  routes: SingleRoute<T>[];
  path?: string;
  middleware?: MiddlewareHandler | MiddlewareHandler[];
  validators?: MiddlewareHandler | MiddlewareHandler[];
  preRequest?: MiddlewareHandler | MiddlewareHandler[];
  postRequest?: MiddlewareHandler | MiddlewareHandler[];
  auth?: boolean;
  permissions?: string[];
}

export class Route<A, R> implements IRoute<A, R> {
  public handler: RequestHandler<A, R>;
  public path: string;
  public method: RequestMethods;
  public middleware: MiddlewareHandler[];
  public validators: MiddlewareHandler[];
  public preRequest: MiddlewareHandler[];
  public postRequest: MiddlewareHandler[];
  public auth?: boolean = true;
  public permissions: string[] = [];

  constructor(route: IRoute<A, R>) {
    this.handler = route.handler;
    this.path = route.path;
    this.method = route.method;
    this.middleware = getAsArray(route.middleware);
    this.validators = getAsArray(route.validators);
    this.preRequest = getAsArray(route.preRequest);
    this.postRequest = getAsArray(route.postRequest);
    this.auth = typeof route.auth === 'undefined' ? true : route.auth;
    this.permissions = getAsArray(route.permissions);
  }
}
export interface IModule {
  signRoute: <A, R>(data: IRoute<A, R>) => Module;
  getRoutes: () => {
    router: Route<Utility, Utility>[];
    validators: MiddlewareHandler[];
    middlewares: MiddlewareHandler[];
    path: string;
  };
}
export class Module implements IModule {
  private router: Route<Utility, Utility>[] = [];
  private validators: MiddlewareHandler[];
  private middlewares: MiddlewareHandler[];
  private path: string;

  constructor(module: { validators?: MiddlewareHandler | MiddlewareHandler[]; middlewares?: MiddlewareHandler | MiddlewareHandler[]; path?: string } = {}) {
    this.validators = getAsArray(module.validators);
    this.middlewares = getAsArray(module.middlewares);
    this.path = module.path ?? '';
  }

  public signRoute<A, R>(data: IRoute<A & MutatedRequest, R>): this {
    this.router.push(new Route<A & MutatedRequest, R>(data));
    return this;
  }

  public getRoutes(): {
    router: Route<Utility, Utility>[];
    validators: MiddlewareHandler[];
    middlewares: MiddlewareHandler[];
    path: string;
    } {
    return {
      router: this.router,
      validators: this.validators,
      middlewares: this.middlewares,
      path: this.path,
    };
  }
}

export type ModuleActionsList = Record<string, MiddlewareHandler>;

export type NestedArray = string | [string, ...NestedArray[]];

export interface ITransactionList {
  cb: (...args: Utility[]) => Promise<Utility>;
  args: Utility[];
}
