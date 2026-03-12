import * as express from 'express'
import {T, TG, $} from '@jacob-haskell-curry/core'
import {Any} from '@jacob-haskell-curry/ethereum/express/Middleware/Any'
import {All} from '@jacob-haskell-curry/ethereum/express/Middleware/All'
import {Placeholder} from '@jacob-haskell-curry/ethereum/express/Middleware/Placeholder'
import {Optional} from '@jacob-haskell-curry/ethereum/express/Middleware/Optional'

declare namespace Middleware {
  interface Handle<TState = T.Any> {
    (req: express.Request, res: express.Response): TState;
  }
  interface Store extends T.Object.Record<T.String, Handle> {}
  interface Identifier extends T.Any {}
  interface Config<TStore extends Middleware.Store> {
    identifier: Middleware.Identifier;
    store: TStore;
    handler: express.RequestHandler;
  }
}
interface Middleware<TStore extends Middleware.Store = Middleware.Store> extends express.RequestHandler {
  identifier: Middleware.Identifier;
  store: TStore;
  errs: T.Any[];
}
class Middleware<TStore extends Middleware.Store> {
  constructor(conf: Middleware.Config<TStore>) {
    let middleware = makeMiddleware<TStore>(conf);
    this.init.call(middleware, this);
    return middleware;
  }
  init(self: Middleware<TStore>) {}
  static Any = Any(Middleware);
  static All = All(Middleware);
  static Optional = Optional(Middleware);
  static Placeholder = Placeholder(Middleware);
}
let makeMiddleware: <TStore extends Middleware.Store>(conf: Middleware.Config<TStore>) => Middleware<TStore>;
makeMiddleware = <TStore extends Middleware.Store>(conf: Middleware.Config<TStore>) => {
  let middleware = ((req, res, next) => {
    new $.Function(conf.handler).call(middleware, req, res, next);
  }) as express.RequestHandler as Middleware<TStore>;
  middleware.identifier = conf.identifier;
  middleware.store = conf.store;
  middleware.errs = [];
  return middleware;
};

export {Middleware}
export default Middleware