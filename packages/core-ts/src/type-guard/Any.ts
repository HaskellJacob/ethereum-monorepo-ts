import * as T from 'lib/type'
import {TypeGuard, TypeGuardSymbol, newTypeGuard} from 'lib/type-guard/type'
import * as TP from 'lib/type-primitive'

let Any: TypeGuard<T.Any>;
Any = newTypeGuard(
  (target, success, error) => {
    return success();
  },
  (target: T.Any): target is T.Any => true,
  () => ['Any']
);

export {Any}