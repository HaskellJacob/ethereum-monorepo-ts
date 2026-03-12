import {BinarySearchTree} from 'lib/DataStructure/BinarySearchTree/BinarySearchTree'
import {BinaryTree} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace BinarySearchTreeES6 {
  interface Template<TValue, TBinaryTree extends BinarySearchTree.Class<TValue> & Fluent.Class>
  extends
  BinarySearchTree.Template<TValue, TBinaryTree>, BinarySearchTree.Base.Template<TValue, TBinaryTree>,
  Fluent.Template<TBinaryTree>, Fluent.Base.Template<TBinaryTree> {
  }
}
interface BinarySearchTreeES6<TValue = T.Any> extends BinarySearchTreeES6.Template<TValue, BinarySearchTreeES6<TValue>>{}
class BinarySearchTreeES6<TValue> {
  constructor(value: TValue) {
    new C.Fn(BinarySearchTree<TValue>()).apply(this, [value]);
  }
  static clone: () => typeof BinarySearchTreeES6 = (
    () => class extends BinarySearchTreeES6 {}
  );
  static mutate: (callback: (BinaryTree: typeof BinarySearchTreeES6) => void) => typeof BinarySearchTreeES6 = (
    callback => (
      U.apply(BinarySearchTreeES6.clone())
      (BinaryTreeES6 => {
        callback(BinaryTreeES6);
        return BinaryTreeES6;
      })
    )
  );
}
P.Object.deepMerge(BinarySearchTreeES6.prototype, BinarySearchTree().prototype);

export * from 'lib/DataStructure/BinarySearchTree/BinarySearchTree'
export {BinarySearchTreeES6}