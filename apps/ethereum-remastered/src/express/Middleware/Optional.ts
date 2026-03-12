import {T, $} from '@jacob-haskell-curry/core';
import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import {Middleware} from '@jacob-haskell-curry/ethereum/express/Middleware/impl'
import * as express from 'express'
type MiddlewareClass = typeof Middleware;

let Optional = (
  (Middleware: MiddlewareClass) =>
  (shouldRequire: (req: express.Request, resolve: (_: T.Bool) => void) => void) =>
  (middleware: Middleware):
  Middleware => {
    let middleware_0 = new Middleware({
      identifier: ['Optional', [middleware].map(_ => _.identifier)],
      store: {},
      handler: (req, res, next) => {
        new Promise.ES6<T.Bool>(resolve => {
          try {
            shouldRequire(req, resolve);
          } catch (err) {
            resolve(false);
          }
        })
          .then(shouldRequire => {
            if (shouldRequire) {
              middleware(req, res, next);
            } else {
              Middleware.Placeholder()(req, res, next);
            }
          })
          .catch(next);
      },
    });
    return middleware_0;
  }
);

export {Optional}
export default Optional