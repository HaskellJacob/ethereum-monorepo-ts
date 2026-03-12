import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import * as TP from 'lib/type-primitive'

let $Object: <TTypeGuards extends Record<T.String, TypeGuard>>(guards: TTypeGuards) => TypeGuard<{[K in keyof TTypeGuards]: TypeGuard.TValue<TTypeGuards[K]>}>;
$Object = <TTypeGuards extends Record<T.String, TypeGuard>>(guards: TTypeGuards) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        target !== null &&
        typeof target === 'object'
      ) {
        for (let k in guards) {
          //if (k in target) {
            let result = guards[k].validate(target[k]);
            if (result.type === 'error') {
              result.stackTrace.path.push(k);
              return result;
            }
          //}
        }
        return success();
      }
      return error(target);
    },
    (target): target is {[K in keyof TTypeGuards]: TypeGuard.TValue<TTypeGuards[K]>} => {
      if (
        target !== null &&
        typeof target === 'object'
      ) {
        for (let k in guards) {
          if (k in target) {
            if (!guards[k](target[k])) {
              return false;
            }
          }
        }
        return true;
      }
      return false;
    },
    (depth) => ['Object', TP.Object.map(guards)(guard => guard.tag(depth + 1))]
  )
);

export {$Object as Object}