import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Number = (
  () =>
  new TypeGuard<T.Number>(
    self => target => (resolve, reject) => {
      if (typeof target === 'number')
        resolve(self);
      else
        reject(self);
    },
    'Number',
    depth => ['Number']
  )
);

export {Number}
export default Number

