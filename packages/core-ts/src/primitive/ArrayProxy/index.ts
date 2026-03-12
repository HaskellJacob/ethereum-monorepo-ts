export * from 'lib/primitive/ArrayProxy/impl'
import {$ArrayProxy as ArrayProxy} from 'lib/primitive/ArrayProxy/impl'
import {$Fn} from 'lib/function'
import * as T from 'lib/type'
import * as TP from 'lib/type-primitive'
import {
  $placeholder,
  $create,
  $cast
} from 'lib/common'
import { $Class, $ES6Class } from 'lib/class'

/*
interface $ArrayProxyES6<T0> extends $ArrayProxy<T0> {}
class $ArrayProxyES6<T0> {
  constructor(array?: T0[]) {
    return new ($ArrayProxy<T0>())(array);
  }
}

export {$ArrayProxyES6 as $Array, $ArrayProxyES6 as Array}
*/

interface ArrayProxyES6<T0> extends ArrayProxy<T0> {}
class ArrayProxyES6<T0> {
  constructor(array?: T0[]) {
    new $Fn(ArrayProxy<T0>()).apply(this, [array]);
  }
  static innerClone: () => typeof ArrayProxyES6 = (
    () => {
      let next = class<T0> extends ArrayProxyES6<T0> {};
      TP.Object.assign(next.prototype, ArrayProxy().prototype);
      return next;
    }
  );
}
type ArrayProxyES6Class = (
  typeof ArrayProxyES6 & $Class<ArrayProxy<unknown>, any[]> & {
    clone: () => ArrayProxyES6Class;
  }
);
type $ArrayProxyES6<T0> = ArrayProxyES6<T0>;
let $ArrayProxyES6: ArrayProxyES6Class;
$ArrayProxyES6 = (function $ArrayProxyES6() {
  return $ES6Class<ArrayProxy<unknown>>()(ArrayProxyES6.innerClone(), {
    clone: $ArrayProxyES6,
  });
})();

export {$ArrayProxyES6 as $Array, $ArrayProxyES6 as Array}