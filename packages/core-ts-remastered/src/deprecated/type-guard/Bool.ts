import * as T from 'lib/type'
import * as $T from 'lib/type-primitive'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'

let Bool = (function () {
  let Bool: TypeGuard<T.Bool>;
  Bool = TypeGuard(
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
  );
  
  let Bool_: <T extends T.Bool>(value: T) => TypeGuard<T>;
  Bool_ = (
    <T extends T.Bool>(value: T) => 
    TypeGuard(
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

  return $T.Object.assign(Bool, {
    _: Bool_,
  });
})();


export {Bool}
export default Bool;