import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Null = (
  () =>
  new TypeGuard<T.Null>(
    self => target => (resolve, reject) => {
      if (target === null)
        resolve(self);
      else
        reject(self);
    },
    'Null',
    depth => ['Null']
  )
);

export {Null}
export default Null