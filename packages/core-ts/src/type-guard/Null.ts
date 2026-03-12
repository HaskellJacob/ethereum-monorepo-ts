import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'

let Null: TypeGuard<T.Null>;
Null = (
  newTypeGuard(
    (target, success, error) => (
      target === null ?
      success() :
      error(target)
    ),
    (target): target is T.Null => (
      target === null
    ),
    () => ['Null']
  )
);

export {Null}