import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import {Undefined} from 'lib/type-guard/Undefined'
import * as TP from 'lib/type-primitive'

let Optional: <T0>(guard: TypeGuard<T0>) => TypeGuard<T.MaybeDefined<T0>>;
Optional = (
  <T0>(guard: TypeGuard<T0>) =>
  newTypeGuard(
    (target, success, error) => {
      let result: TypeGuard.ValidationResult;
      if ((result = guard.validate(target)).type === 'success') {
        return success();
      }
      if ((result = Undefined.validate(target)).type === 'success') {
        return success();
      }
      return error(target);
    },
    (target): target is T.MaybeDefined<T0> => (
      guard(target) || Undefined(target)
    ),
    (depth) => ['Optional', guard.tag(depth + 1)]
  )
);

export {Optional}