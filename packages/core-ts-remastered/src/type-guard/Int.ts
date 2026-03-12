import * as T from '@jacob-haskell-curry/core/type'
import '@jacob-haskell-curry/core/type-plus'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'
import {Number} from '@jacob-haskell-curry/core/type-guard/Number'
import {String} from '@jacob-haskell-curry/core/type-guard/String'

let Int = (function () {
  let Int = (
    () =>
    new TypeGuard<T.Int>(
      self => target => (resolve, reject) => {
        if (Number().guard(target) && Math.floor(target) == target)
          resolve(self);
        else
          reject(self);
      },
      'Int',
      depth => ['Int']
    )
  );
  let IntString = (
    () =>
    new TypeGuard<T.Int.String>(
      self => target => (resolve, reject) => {
        if (String().guard(target) && Int().guard(parseInt(target)))
          resolve(self);
        else
          reject(self);
      },
      'Int.String',
      depth => ['Int.String']
    )
  );
  return T.Object.assign(Int, {
    String: IntString,
  })
})();

export {Int}
export default Int