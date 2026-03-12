import {T, $} from '@jacob-haskell-curry/core';
import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import {Middleware} from '@jacob-haskell-curry/ethereum/express/Middleware/impl'
type MiddlewareClass = typeof Middleware;

let Any = (
  (Middleware: MiddlewareClass) =>
  (...middlewares: Middleware[]):
  Middleware => {
    let middleware = new Middleware({
      identifier: ['Any', middlewares.map(_ => _.identifier)],
      store: {},
      handler: (req, res, next) => {
        ;(function loop(i: T.Int = 0, errs: T.Any[] = []) {
          if (i < middlewares.length) {
            new Promise.ES6<void>((resolve, reject) => {
              let next = (err: T.Any) => {
                if (typeof err === 'undefined') {
                  resolve();
                } else {
                  errs.push(err);
                  reject(err);
                }
                middleware.errs = errs;
              };
              try {
                middlewares[i](req, res, next);
              } catch (err) {
                errs.push(err);
                reject(err);
              }
            })
              .then(
                () => next(),
                () => loop(i + 1, errs)
              );
          } else {
            next(errs);
          }
        })();
      },
    });
    return middleware;
  }
);

export {Any}
export default {Any}