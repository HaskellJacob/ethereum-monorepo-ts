import {BinaryTreeExtension_Duplicate} from 'lib/DataStructure/BinaryTree/Extension/Duplicate/BinaryTreeExtension_Duplicate'
import {BinaryTree} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace BinaryTreeExtension_Duplicate_ES6 {
  interface Template<TValue, TBinaryTree extends BinaryTreeExtension_Duplicate.Class<TValue> & Fluent.Class>
  extends
  BinaryTreeExtension_Duplicate.Template<TValue, TBinaryTree>, BinaryTreeExtension_Duplicate.Base.Template<TValue, TBinaryTree>,
  Fluent.Template<TBinaryTree>, Fluent.Base.Template<TBinaryTree> {
  }
}
interface BinaryTreeExtension_Duplicate_ES6<TValue = T.Any> extends BinaryTreeExtension_Duplicate_ES6.Template<TValue, BinaryTreeExtension_Duplicate_ES6<TValue>>{}
class BinaryTreeExtension_Duplicate_ES6<TValue> {
  constructor(value: TValue) {
    new C.Fn(BinaryTreeExtension_Duplicate<TValue>()).apply(this, [value]);
  }
  static clone: () => typeof BinaryTreeExtension_Duplicate_ES6 = (
    () => class extends BinaryTreeExtension_Duplicate_ES6 {}
  );
  static mutate: (callback: (BinaryTree: typeof BinaryTreeExtension_Duplicate_ES6) => void) => typeof BinaryTreeExtension_Duplicate_ES6 = (
    callback => (
      U.apply(BinaryTreeExtension_Duplicate_ES6.clone())
      (BinaryTreeES6 => {
        callback(BinaryTreeES6);
        return BinaryTreeES6;
      })
    )
  );
}
P.Object.deepMerge(BinaryTreeExtension_Duplicate_ES6.prototype, BinaryTreeExtension_Duplicate().prototype);

export * from 'lib/DataStructure/BinaryTree/Extension/Duplicate/BinaryTreeExtension_Duplicate'
export {BinaryTreeExtension_Duplicate_ES6}