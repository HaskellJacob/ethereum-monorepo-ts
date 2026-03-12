import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Undefined = (
  () =>
  new TypeGuard<T.Undefined>(
    self => target => (resolve, reject) => {
      if (typeof target === 'undefined')
        resolve(self);
      else
        reject(self);
    },
    'Undefined',
    depth => ['Undefined']
  )
);

export {Undefined}
export default Undefined