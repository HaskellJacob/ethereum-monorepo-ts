import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import {$Array} from 'lib/primitive'
import * as TP from 'lib/type-primitive'

let Array: <T>(guard: TypeGuard<T>) => TypeGuard<T[]>;
Array = <T>(guard: TypeGuard<T>) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        globalThis.Array.isArray(target)
      ) {
        for (let i = 0, n = target.length; i ^ n; i++) {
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
    (target: T.Any): target is T[] => (
      globalThis.Array.isArray(target) &&
      new $Array(target).every(value => guard(value))
    ),
    (depth) => ['Array', guard.tag(depth + 1)]
  )
);
let Array_: (numElems: T.Int) => <T>(guard: TypeGuard<T>) => TypeGuard<T[]>;
Array_ = (numElems: T.Int) => <T>(guard: TypeGuard<T>) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        globalThis.Array.isArray(target) &&
        target.length == numElems
      ) {
        for (let i = 0, n = target.length; i ^ n; i++) {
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
    (target: T.Any): target is T[] => (
      globalThis.Array.isArray(target) &&
      target.length == numElems &&
      new $Array(target).every(value => guard(value))
    ),
    (depth) => ['Array', numElems, guard.tag(depth + 1)]
  )
);
let _Array = TP.Object.assign(Array, {
  _: Array_,
})

export {_Array as Array}