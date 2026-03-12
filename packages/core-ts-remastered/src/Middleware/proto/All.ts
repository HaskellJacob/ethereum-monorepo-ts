import * as T from '@jacob-haskell-curry/core/type'
import * as $ from '@jacob-haskell-curry/core/$'
import {Middleware} from '@jacob-haskell-curry/core/Middleware/proto/Middleware'

let All: (
  (_: typeof Middleware) => {
    <T0, T1>(..._: [Middleware<T0, T1>]): Middleware<T0, T1>;
    <T0, T1, T2>(..._: [Middleware<T0, T1>, Middleware<T1, T2>]): Middleware<T0, T2>;
    <T0, T1, T2, T3>(..._: [Middleware<T0, T1>, Middleware<T1, T2>, Middleware<T2, T3>]): Middleware<T0, T3>;
    (...middlewares: Middleware[]): Middleware;
  }
);
All = (
  Middleware =>
  (...middlewares: Middleware[]): Middleware =>
  new Middleware((store, resolve, reject) => {
    ;(function loop(i, store): void {
      if (i < middlewares.length) {
        let fn = middlewares[i].fn;
        try {
          fn(store, store => loop(i + 1, store), reject);
        } catch (reason) {
          reject([reason]);
        }
      } else {
        resolve(store);
      }
    })(0, store);
  })
);

export {All}