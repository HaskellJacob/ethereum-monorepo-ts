import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Rename = (
  (tag: TypeGuard.Tag, fullTag: TypeGuard.FullTag) =>
  <T0>(guard: TypeGuard<T0>) =>
  new TypeGuard<T0>(
    self => target => (resolve, reject, trNext) => {
      guard.validate(target)(resolve, reject, trNext);
    },
    tag,
    fullTag
  )
);

export {Rename}
export default Rename