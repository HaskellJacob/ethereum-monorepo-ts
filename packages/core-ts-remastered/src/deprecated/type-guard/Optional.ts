import * as T from 'lib/type'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'
import {Undefined} from 'lib/deprecated/type-guard/Undefined'
import * as TP from 'lib/type-primitive'

let Optional: <T0>(guard: TypeGuard<T0>) => TypeGuard<T.Optional<T0>>;
Optional = (
  <T0>(guard: TypeGuard<T0>) =>
  TypeGuard(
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
    (target): target is T.Optional<T0> => (
      guard(target) || Undefined(target)
    ),
    (depth) => ['Optional', guard.tag(depth + 1)]
  )
);

export {Optional}
export default Optional;