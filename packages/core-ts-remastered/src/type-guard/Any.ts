import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Any = (
  () =>
  new TypeGuard<T.Any>(
    self => target => (resolve, reject) => {
      resolve(self);
    },
    'Any',
    depth => ['Any']
  )
);

export {Any}
export default Any