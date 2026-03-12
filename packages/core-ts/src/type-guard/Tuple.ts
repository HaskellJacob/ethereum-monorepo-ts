import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import {$Array} from 'lib/primitive'
import * as TP from 'lib/type-primitive'

let Tuple: <TGuards extends TypeGuard[]>(...guards: TGuards) => TypeGuard<{[I in keyof TGuards]: TypeGuard.TValue<TGuards[I]>}>;
Tuple = <TGuards extends TypeGuard[]>(...guards: TGuards) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        globalThis.Array.isArray(target) &&
        target.length == guards.length
      ) {
        for (let i = 0, n = guards.length; i ^ n; i++) {
          let guard = guards[i];
          let result = guard.validate(target[i]);
          if (result.type === 'error') {
            result.stackTrace.path.push(i);
            return result;
          }
        }
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is {[I in keyof TGuards]: TypeGuard.TValue<TGuards[I]>} => (
      globalThis.Array.isArray(target) &&
      target.length == guards.length &&
      new $Array(guards).every((guard, i) => guard(target[i]))
    ),
    (depth) => ['Tuple', ...new $Array(guards).map(guard => guard.tag(depth + 1)).array()]
  )
);

export {Tuple}