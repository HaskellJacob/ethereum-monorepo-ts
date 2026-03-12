import {BinaryTreeExtension_Height_Rotation} from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation/BinaryTreeExtension_Height_Rotation'
import {BinaryTreeExtension_Rotation} from 'lib/DataStructure/BinaryTree/Extension/Rotation/BinaryTreeExtension_Rotation'
import {BinaryTreeExtension_Height} from 'lib/DataStructure/BinaryTree/Extension/Height/BinaryTreeExtension_Height'
import {BinaryTree} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace BinaryTreeExtension_Height_Rotation_ES6 {
  interface Template<TValue, TBinaryTree extends BinaryTreeExtension_Height_Rotation.Class<TValue> & Fluent.Class>
  extends
  BinaryTreeExtension_Height_Rotation.Template<TValue, TBinaryTree>, BinaryTreeExtension_Height_Rotation.Base.Template<TValue, TBinaryTree>,
  Fluent.Template<TBinaryTree>, Fluent.Base.Template<TBinaryTree> {
  }
}
interface BinaryTreeExtension_Height_Rotation_ES6<TValue = T.Any> extends BinaryTreeExtension_Height_Rotation_ES6.Template<TValue, BinaryTreeExtension_Height_Rotation_ES6<TValue>>{}
class BinaryTreeExtension_Height_Rotation_ES6<TValue> {
  constructor(value: TValue) {
    new C.Fn(BinaryTreeExtension_Height_Rotation<TValue>()).apply(this, [value]);
  }
  static clone: () => typeof BinaryTreeExtension_Height_Rotation_ES6 = (
    () => class extends BinaryTreeExtension_Height_Rotation_ES6 {}
  );
  static mutate: (callback: (BinaryTree: typeof BinaryTreeExtension_Height_Rotation_ES6) => void) => typeof BinaryTreeExtension_Height_Rotation_ES6 = (
    callback => (
      U.apply(BinaryTreeExtension_Height_Rotation_ES6.clone())
      (BinaryTreeES6 => {
        callback(BinaryTreeES6);
        return BinaryTreeES6;
      })
    )
  );
}
P.Object.deepMerge(BinaryTreeExtension_Height_Rotation_ES6.prototype, BinaryTreeExtension_Height_Rotation().prototype);

export * from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation/BinaryTreeExtension_Height_Rotation'
export {BinaryTreeExtension_Height_Rotation_ES6}