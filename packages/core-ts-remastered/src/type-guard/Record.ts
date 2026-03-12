import * as T from '@jacob-haskell-curry/core/type-plus'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Record = (
  <T0>(guard: TypeGuard<T0>) =>
  new TypeGuard<Record<T.String, T0>>(
    self => target => (resolve, reject, trNext) => {
      if (
        target !== null &&
        typeof target === 'object'
      ) {
        let keys = T.Object.keys(target);
        ;(function loop(i = 0, next = () => loop(i + 1)): void {
          let key = keys[i];
          if (i == keys.length) {
            resolve(self);
          } else if (typeof key === 'string') {
            guard.validate(target[key])(next, reject, trNext);
          } else {
            next();
          }
        })();
      } else {
        reject(self);
      }
    },
    'Record',
    depth => ['Record', guard.fullTag(depth + 1)]
  )
    .own(guard)
);

export {Record}
export default Record