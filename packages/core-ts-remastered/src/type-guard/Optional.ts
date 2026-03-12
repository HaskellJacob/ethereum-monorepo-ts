import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'
import {Union} from '@jacob-haskell-curry/core/type-guard/Union'
import {Undefined} from '@jacob-haskell-curry/core/type-guard/Undefined'
import {Rename} from '@jacob-haskell-curry/core/type-guard/Rename'

let Optional = (
  <T0>(guard: TypeGuard<T0>):
  TypeGuard<T0 | T.Undefined> =>
  Rename(
    `Optional(${guard.tag})`,
    depth => ['Optional', [guard.fullTag(depth + 1)]]
  )(
    Union(Undefined(), guard)
  )
    .own(guard)
);

export {Optional}
export default Optional