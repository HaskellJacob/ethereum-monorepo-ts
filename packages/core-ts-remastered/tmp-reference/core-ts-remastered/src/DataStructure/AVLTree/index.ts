import {AVLTree} from 'lib/DataStructure/AVLTree/AVLTree'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace AVLTreeES6 {
  interface Template<TValue, TAVLTree extends AVLTree.Class<TValue> & Fluent.Class>
  extends
  AVLTree.Template<TValue, TAVLTree>, AVLTree.Base.Template<TValue, TAVLTree>,
  Fluent.Template<TAVLTree>, Fluent.Base.Template<TAVLTree> {
  }
}
interface AVLTreeES6<TValue = T.Any> extends AVLTreeES6.Template<TValue, AVLTreeES6<TValue>>{}
class AVLTreeES6<TValue> {
  constructor(value: TValue) {
    new C.Fn(AVLTree<TValue>()).apply(this, [value]);
  }
  static clone: () => typeof AVLTreeES6 = (
    () => class extends AVLTreeES6 {}
  );
  static mutate: (callback: (BinaryTree: typeof AVLTreeES6) => void) => typeof AVLTreeES6 = (
    callback => (
      U.apply(AVLTreeES6.clone())
      (BinaryTreeES6 => {
        callback(BinaryTreeES6);
        return BinaryTreeES6;
      })
    )
  );
}
P.Object.deepMerge(AVLTreeES6.prototype, AVLTree().prototype);

export * from 'lib/DataStructure/AVLTree/AVLTree'
export {AVLTreeES6}

export * from 'lib/DataStructure/AVLTree/Extension/Duplicate'