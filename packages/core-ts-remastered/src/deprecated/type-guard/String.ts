import * as T from 'lib/type'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'

let String = (function () {
  let String: TypeGuard<T.String>;
  String = TypeGuard(
    (target, success, error) => {
      if (typeof target === 'string') {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.String => (
      typeof target === 'string'
    ),
    () => ['String']
  );
  let String_: <T extends T.String>(value: T) => TypeGuard<T>;
  String_ = 
    <T extends T.String>(value: T) => (
    TypeGuard(
      (target, success, error) => {
        if (
          String(target) &&
          target === value
        ) {
          return success();
        }
        return error(target);
      },
      (target: T.Any): target is T => (
        String(target) &&
        target === value
      ),
      () => ['String', value]
    )
  );

  return Object.assign(String, {
    _: String_,
  });
})();

export {String}
export default String;