import * as T from '@jacob-haskell-curry/core/type-plus'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let $Object = (
  <TTypeGuards extends Record<T.String, TypeGuard>>(guards: TTypeGuards) =>
  new TypeGuard<{[K in keyof TTypeGuards]: TypeGuard.TValue<TTypeGuards[K]>}>(
    self => target => (resolve, reject, trNext) => {
      if (
        target !== null &&
        typeof target === 'object'
      ) {
        let keys = T.Object.keys(guards);
        ;(function loop(i = 0, next = () => loop(i + 1)): void {
          let key = keys[i];
          if (i == keys.length) {
            resolve(self);
          } else {
            guards[key].validate(target[key])(next, reject, trNext);
          }
        })();
      } else {
        reject(self);
      }
    },
    'Object',
    depth => ['Object', T.Object.map(guards)(guard => guard.fullTag(depth + 1))]
  )
    .own(...T.Object.keys(guards).map(key => guards[key]))
);

export {$Object as Object}
export default $Object