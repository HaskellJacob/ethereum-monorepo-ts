import * as T from 'lib/type'
import * as TP from 'lib/type-primitive'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'

let Bool: TypeGuard<T.Bool>;
Bool = (
  newTypeGuard(
    (target, success, error) => {
      if (typeof target === 'boolean') {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.Bool => (
      typeof target === 'boolean'
    ),
    () => ['Bool']
  )
);

let Bool_: <T extends T.Bool>(value: T) => TypeGuard<T>;
Bool_ = <T extends T.Bool>(value: T) => (
  newTypeGuard(
    (target, success, error) => {
      if (Bool(target) && target == value) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T => (
      Bool(target) && target == value
    ),
    () => ['Bool', value]
  )
);

let $Bool = TP.Object.assign(Bool, {
  _: Bool_,
})

export {$Bool as Bool}