import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'
import {Undefined} from '@jacob-haskell-curry/core/type-guard/Undefined'

let Tuple = (
  <TTypeGuards extends TypeGuard[]>(...guards: TTypeGuards) =>
  new TypeGuard<{[I in keyof TTypeGuards]: TypeGuard.TValue<TTypeGuards[I]>}>(
    self => target => (resolve, reject, trNext) => {
      if (
        globalThis.Array.isArray(target) &&
        guards.length == target.length
      ) {
        let n = target.length;
        ;(function loop(i = 0, next = () => loop(i + 1)): void {
          if (i == n) {
            resolve(self);
          } else {
            guards[i].validate(target[i])(next, reject, trNext);
          }
        })();
      } else {
        reject(self);
      }
    },
    'Tuple',
    depth => ['Tuple', guards.map(guard => guard.fullTag(depth + 1))]
  )
);

export {Tuple}
export default Tuple