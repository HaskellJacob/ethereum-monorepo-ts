export * from 'lib/data-structure/BinaryTree/impl'
import {BinaryTree} from 'lib/data-structure/BinaryTree/impl'
import {$Fn} from 'lib/function'
import * as T from 'lib/type'
import * as TP from 'lib/type-primitive'
import {
  $placeholder,
  $create,
  $cast
} from 'lib/common'
import { $Class, $ES6Class } from 'lib/class'

interface BinaryTreeES6<T0> extends BinaryTree<T0> {}
class BinaryTreeES6<T0> {
  constructor(value: T0) {
    new $Fn(BinaryTree<T0>()).apply(this, [value]);
  }
  static innerClone: () => typeof BinaryTreeES6 = (
    () => {
      let next = class<T0> extends BinaryTreeES6<T0> {};
      TP.Object.assign(next.prototype, BinaryTree().prototype);
      return next;
    }
  );
}
type BinaryTreeES6Class = (
  typeof BinaryTreeES6 & $Class<BinaryTree<unknown>, any[]> & {
    clone: () => BinaryTreeES6Class;
  }
);
type $BinaryTreeES6<T0> = BinaryTreeES6<T0>;
let $BinaryTreeES6: BinaryTreeES6Class;
$BinaryTreeES6 = (function $BinaryTreeES6() {
  return $ES6Class<BinaryTree<unknown>>()(BinaryTreeES6.innerClone(), {
    clone: $BinaryTreeES6,
  });
})();

export {$BinaryTreeES6 as BinaryTree}