import * as T from '@jacob-haskell-curry/core/type'
import * as $ from '@jacob-haskell-curry/core/$'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'
import {Int} from '@jacob-haskell-curry/core/type-guard/Int'
import {Undefined} from '@jacob-haskell-curry/core/type-guard/Undefined'

let Array = (function () {
  let Array_ = (
    (numElems?: T.Int) =>
    <T0>(guard: TypeGuard<T0>) =>
    new TypeGuard<T0[]>(
      self => target => (resolve, reject, trNext) => {
        if (
          globalThis.Array.isArray(target) &&
          (Undefined().guard(numElems) || numElems == target.length)
        ) {
          let n = target.length;
          ;(function loop(i = 0, next = trNext(() => loop(i + 1))): void {
            if (i == n) {
              resolve(self);
            } else {
              guard.validate(target[i])(next, reject, trNext);
            }
          })();
        } else {
          reject(self);
        }
      },
      'Array',
      depth => ['Array', guard.fullTag(depth + 1)]
    )
      .own(guard)
  );
  let Array = Array_();
  return Object.assign(Array, {
    _: Array_,
  })
})();

export {Array}
export default Array