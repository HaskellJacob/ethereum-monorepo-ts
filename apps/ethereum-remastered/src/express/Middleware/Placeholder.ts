import {T, $} from '@jacob-haskell-curry/core';
import {Promise} from '@jacob-haskell-curry/core/data-structure/Promise'
import {Middleware} from '@jacob-haskell-curry/ethereum/express/Middleware/impl'
type MiddlewareClass = typeof Middleware;

let Placeholder = (
  (Middleware: MiddlewareClass) =>
  ():
  Middleware => {
    let middleware = new Middleware({
      identifier: ['Placeholder'],
      store: {},
      handler: (req, res, next) => {
        next();
      },
    });
    return middleware;
  }
);

export {Placeholder}
export default {Placeholder}