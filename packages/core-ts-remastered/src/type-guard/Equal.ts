import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Equal = (
  <T>() =>
  <U extends T>(value: U) =>
  new TypeGuard<U>(
    self => target => (resolve, reject) => {
      if (target === value)
        resolve(self);
      else
        reject(self);
    },
    'Equal',
    depth => ['Equal', [value]]
  )
);

export {Equal}
export default Equal