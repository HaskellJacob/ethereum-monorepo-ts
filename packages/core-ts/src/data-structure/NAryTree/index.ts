export * from 'lib/data-structure/NAryTree/impl'
import {NAryTree} from 'lib/data-structure/NAryTree/impl'
import {$Fn} from 'lib/function'
import * as TP from 'lib/type-primitive'
import * as T from 'lib/type'
import {
  $placeholder,
  $create,
  $cast
} from 'lib/common'
import { $Class, $ES6Class } from 'lib/class'

interface NAryTreeES6<T0> extends NAryTree<T0> {}
class NAryTreeES6<T0> {
  constructor(value: T0) {
    new $Fn(NAryTree<T0>()).apply(this, [value]);
  }
  static innerClone: () => typeof NAryTreeES6 = (
    () => {
      let next = class<T0> extends NAryTreeES6<T0> {};
      TP.Object.assign(next.prototype, NAryTree().prototype);
      return next as typeof NAryTreeES6;
    }
  );
}
type NAryTreeES6Class = (
  typeof NAryTreeES6 & $Class<NAryTree<unknown>, any[]> & {
    clone: () => NAryTreeES6Class;
    reflect: <TClass extends $Class<NAryTree.HKT<NAryTree.Kind, unknown>>>(NAryTree: TClass) => TClass;
  }
);
type $NAryTreeES6<T0> = NAryTreeES6<T0>;
let $NAryTreeES6: NAryTreeES6Class;
$NAryTreeES6 = (function $NAryTreeES6() {
  return $ES6Class<NAryTree<unknown>>()(NAryTreeES6.innerClone(), {
    clone: $NAryTreeES6,
    reflect: NAryTree.reflect(),
  });
})();

export {$NAryTreeES6 as NAryTree}