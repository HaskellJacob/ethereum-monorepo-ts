import {AVLTreeExtension_Duplicate} from 'lib/DataStructure/AVLTree/Extension/Duplicate/AVLTreeExtension_Duplicate'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace AVLTreeExtension_Duplicate_ES6 {
  interface Template<TValue, TAVLTree extends AVLTreeExtension_Duplicate.Class<TValue> & Fluent.Class>
  extends
  AVLTreeExtension_Duplicate.Template<TValue, TAVLTree>, AVLTreeExtension_Duplicate.Base.Template<TValue, TAVLTree>,
  Fluent.Template<TAVLTree>, Fluent.Base.Template<TAVLTree> {
  }
}
interface AVLTreeExtension_Duplicate_ES6<TValue = T.Any> extends AVLTreeExtension_Duplicate_ES6.Template<TValue, AVLTreeExtension_Duplicate_ES6<TValue>>{}
class AVLTreeExtension_Duplicate_ES6<TValue> {
  constructor(value: TValue) {
    new C.Fn(AVLTreeExtension_Duplicate<TValue>()).apply(this, [value]);
  }
  static clone: () => typeof AVLTreeExtension_Duplicate_ES6 = (
    () => class extends AVLTreeExtension_Duplicate_ES6 {}
  );
  static mutate: (callback: (BinaryTree: typeof AVLTreeExtension_Duplicate_ES6) => void) => typeof AVLTreeExtension_Duplicate_ES6 = (
    callback => (
      U.apply(AVLTreeExtension_Duplicate_ES6.clone())
      (BinaryTreeES6 => {
        callback(BinaryTreeES6);
        return BinaryTreeES6;
      })
    )
  );
}
P.Object.deepMerge(AVLTreeExtension_Duplicate_ES6.prototype, AVLTreeExtension_Duplicate().prototype);

export * from 'lib/DataStructure/AVLTree/Extension/Duplicate/AVLTreeExtension_Duplicate'
export {AVLTreeExtension_Duplicate_ES6}