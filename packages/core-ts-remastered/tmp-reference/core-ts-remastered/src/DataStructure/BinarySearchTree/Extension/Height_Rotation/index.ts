import {BinarySearchTreeExtension_Height_Rotation} from 'lib/DataStructure/BinarySearchTree/Extension/Height_Rotation/BinarySearchTreeExtension_Height_Rotation'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace BinarySearchTreeExtension_Height_Rotation_ES6 {
  interface Template<TValue, TBinarySearchTree extends BinarySearchTreeExtension_Height_Rotation.Class<TValue> & Fluent.Class>
  extends
  BinarySearchTreeExtension_Height_Rotation.Template<TValue, TBinarySearchTree>, BinarySearchTreeExtension_Height_Rotation.Base.Template<TValue, TBinarySearchTree>,
  Fluent.Template<TBinarySearchTree>, Fluent.Base.Template<TBinarySearchTree> {
  }
}
interface BinarySearchTreeExtension_Height_Rotation_ES6<TValue = T.Any> extends BinarySearchTreeExtension_Height_Rotation_ES6.Template<TValue, BinarySearchTreeExtension_Height_Rotation_ES6<TValue>>{}
class BinarySearchTreeExtension_Height_Rotation_ES6<TValue> {
  constructor(value: TValue) {
    new C.Fn(BinarySearchTreeExtension_Height_Rotation<TValue>()).apply(this, [value]);
  }
  static clone: () => typeof BinarySearchTreeExtension_Height_Rotation_ES6 = (
    () => class extends BinarySearchTreeExtension_Height_Rotation_ES6 {}
  );
  static mutate: (callback: (BinaryTree: typeof BinarySearchTreeExtension_Height_Rotation_ES6) => void) => typeof BinarySearchTreeExtension_Height_Rotation_ES6 = (
    callback => (
      U.apply(BinarySearchTreeExtension_Height_Rotation_ES6.clone())
      (BinaryTreeES6 => {
        callback(BinaryTreeES6);
        return BinaryTreeES6;
      })
    )
  );
}
P.Object.deepMerge(BinarySearchTreeExtension_Height_Rotation_ES6.prototype, BinarySearchTreeExtension_Height_Rotation().prototype);

export * from 'lib/DataStructure/BinarySearchTree/Extension/Height_Rotation/BinarySearchTreeExtension_Height_Rotation'
export {BinarySearchTreeExtension_Height_Rotation_ES6}