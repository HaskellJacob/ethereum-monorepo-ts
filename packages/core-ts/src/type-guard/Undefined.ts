import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'

let Undefined: TypeGuard<T.Undefined>;
Undefined = (
  newTypeGuard(
    (target, success, error) => (
      typeof target === 'undefined' ?
      success() :
      error(target)
    ),
    (target): target is T.Undefined => (
      typeof target === 'undefined'
    ),
    () => ['Undefined']
  )
);

export {Undefined}