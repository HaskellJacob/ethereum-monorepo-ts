import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Bool = (
  () =>
  new TypeGuard<T.Bool>(
    self => target => (resolve, reject) => {
      if (typeof target === 'boolean')
        resolve(self);
      else
        reject(self);
    },
    'Bool',
    depth => ['Bool']
  )
);

export {Bool}
export default Bool