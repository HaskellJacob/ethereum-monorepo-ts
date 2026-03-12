import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import {Null} from 'lib/type-guard/Null'
import * as TP from 'lib/type-primitive'

let Nullable: <T0>(guard: TypeGuard<T0>) => TypeGuard<T.MaybeDefined<T0>>;
Nullable = (
  <T0>(guard: TypeGuard<T0>) =>
  newTypeGuard(
    (target, success, error) => {
      let result: TypeGuard.ValidationResult;
      if ((result = guard.validate(target)).type === 'success') {
        return success();
      }
      if ((result = Null.validate(target)).type === 'success') {
        return success();
      }
      return error(target);
    },
    (target): target is T.MaybeDefined<T0> => (
      guard(target) || Null(target)
    ),
    (depth) => ['Optional', guard.tag(depth + 1)]
  )
);

export {Nullable}