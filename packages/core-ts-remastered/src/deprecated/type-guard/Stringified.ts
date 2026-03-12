import * as T from 'lib/type'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'

let Stringified: <T>(guard: TypeGuard<T>, parse: (target: T.String) => T) => TypeGuard<T>;
Stringified = (
  <T>(guard: TypeGuard<T>, parse: (target: T.String) => T) =>
  TypeGuard(
    (target, success, error) => {
      if (
        typeof target === 'string' &&
        guard(target = parse(target))
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T => (
      typeof target === 'string' &&
      guard(target = parse(target))
    ),
    (depth) => ['Stringified', guard.tag(depth + 1)],
    parse
  )
);

export {Stringified}
export default Stringified;