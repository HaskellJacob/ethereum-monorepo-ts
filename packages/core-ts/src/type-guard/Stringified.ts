import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import {$Array} from 'lib/primitive'
import * as TP from 'lib/type-primitive'

let Stringified: <T>(guard: TypeGuard<T>, parse: (target: T.String) => T) => TypeGuard<T>;
Stringified = <T>(guard: TypeGuard<T>, parse: (target: T.String) => T) => (
  guard.parse,
  newTypeGuard(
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