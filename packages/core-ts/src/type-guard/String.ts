import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import * as TP from 'lib/type-primitive'

let String: TypeGuard<T.String>;
String = (
  newTypeGuard(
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
  )
);
let String_: <T extends T.String>(value: T) => TypeGuard<T.String<T>>;
String_ = <T extends T.String>(value: T) => (
  newTypeGuard(
    (target, success, error) => {
      if (
        String(target) &&
        target === value
      ) {
        return success();
      }
      return error(target);
    },
    (target: T.Any): target is T.String<T> => (
      String(target) &&
      target === value
    ),
    () => ['String', value]
  )
);

let $String = TP.Object.assign(String, {
  _: String_,
})

export {$String as String}