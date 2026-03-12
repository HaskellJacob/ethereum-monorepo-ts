import {BinaryTree} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace BinaryTreeES6 {
  interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> & Fluent.Class>
  extends
  BinaryTree.Template<TValue, TBinaryTree>, BinaryTree.Base.Template<TValue, TBinaryTree>,
  Fluent.Template<TBinaryTree>, Fluent.Base.Template<TBinaryTree> {
  }
}
interface BinaryTreeES6<TValue = T.Any> extends BinaryTreeES6.Template<TValue, BinaryTreeES6<TValue>>{}
class BinaryTreeES6<TValue> {
  constructor(value: TValue) {
    new C.Fn(BinaryTree<TValue>()).apply(this, [value]);
  }
  static clone: () => typeof BinaryTreeES6 = (
    () => class extends BinaryTreeES6 {}
  );
  static mutate: (callback: (BinaryTree: typeof BinaryTreeES6) => void) => typeof BinaryTreeES6 = (
    callback => (
      U.apply(BinaryTreeES6.clone())
      (BinaryTreeES6 => {
        callback(BinaryTreeES6);
        return BinaryTreeES6;
      })
    )
  );
  static identity: <TBinaryTreeClass extends C.Constructor<BinaryTree.Template<T.Any>>>(BinaryTree: TBinaryTreeClass) => TBinaryTreeClass = (
    _ => _
  );
}
P.Object.deepMerge(BinaryTreeES6.prototype, BinaryTree().prototype);

export * from 'lib/DataStructure/BinaryTree/BinaryTree'
export {BinaryTreeES6}

export * from 'lib/DataStructure/BinaryTree/Extension/Duplicate'
export * from 'lib/DataStructure/BinaryTree/Extension/Height'
export * from 'lib/DataStructure/BinaryTree/Extension/Rotation'
export * from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation'
export * from 'lib/DataStructure/BinaryTree/Extension/Duplicate_Height_Rotation'