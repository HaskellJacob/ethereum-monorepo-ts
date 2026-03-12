import * as T from '@jacob-haskell-curry/core/type'
import * as $ from '@jacob-haskell-curry/core/$'
import {Middleware} from '@jacob-haskell-curry/core/Middleware/proto/Middleware'

let Any: (
  (_: typeof Middleware) => {
    <T0, T1>(..._: [Middleware<T0, T1>]): Middleware<T0, T1>;
    <T0, T1, T2>(..._: [Middleware<T0, T1>, Middleware<T0, T2>]): Middleware<T0, T1 | T2>;
    <T0, T1, T2, T3>(..._: [Middleware<T0, T1>, Middleware<T0, T2>, Middleware<T0, T3>]): Middleware<T0, T1 | T2 | T3>;
    (...middlewares: Middleware[]): Middleware;
  }
);
Any = (
  Middleware =>
  (...middlewares: Middleware[]): Middleware =>
  new Middleware((store, resolve, reject) => {
    ;(function loop(i = 0, reasons: T.Any[] = []): void {
      if (i < middlewares.length) {
        let fn = middlewares[i].fn;
        try {
          fn(store, resolve, reason => loop(i + 1, (reasons.push(reason), reasons)));
        } catch (reason) {
          reject([reason]);
        }
      } else {
        reject(reasons);
      }
    })();
  })
);

export {Any}