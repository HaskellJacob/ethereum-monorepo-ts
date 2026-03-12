import * as T from '@jacob-haskell-curry/core/type'
import '@jacob-haskell-curry/core/type-plus'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Lazy = (
  (tag: T.String, maxDepth: T.Int = 10) =>
  <T0>(guardThunks: {[K in keyof T0]: () => TypeGuard<T0[K]>}) =>
  new TypeGuard<T0>(
    self => target => (resolve, reject, trNext) => {
      if (
        target !== null &&
        typeof target === 'object'
      ) {
        let keys = T.Object.keys(guardThunks);
        ;(function loop(i = 0, next = () => loop(i + 1)): void {
          let key = keys[i];
          if (i == keys.length) {
            resolve(self);
          } else {
            guardThunks[key]().validate(target[key])(next, reject, trNext);
          }
        })();
      } else {
        reject(self);
      }
    },
    `Lazy(${tag})`,
    (depth) => [
      'Lazy', tag, 
      depth < maxDepth ?
      T.Object.map(guardThunks as T.Object.Record<keyof T.Any, () => TypeGuard>)(guardThunk => {
        return guardThunk().fullTag(depth + 1);
      }) :
      {}
    ]
  )
);

export {Lazy}
export default Lazy