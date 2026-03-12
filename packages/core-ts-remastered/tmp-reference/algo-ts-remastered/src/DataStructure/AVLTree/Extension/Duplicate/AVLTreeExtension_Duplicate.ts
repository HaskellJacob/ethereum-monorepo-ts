import {Class} from 'lib/Common/Class'
import {define, create_, pick, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTreeExtension_Duplicate} from 'lib/DataStructure/BinaryTree/Extension/Duplicate'
import {BinarySearchTreeExtension_Duplicate} from 'lib/DataStructure/BinarySearchTree/Extension/Duplicate'
import {AVLTree} from 'lib/DataStructure/AVLTree'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {Vector} from 'lib/DataStructure/Vector'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolAVLTreeExtension_Duplicate = Symbol('AVLTreeExtension_Duplicate<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace AVLTreeExtension_Duplicate {
  interface Class<TValue> extends BinaryTreeExtension_Duplicate.Class<TValue>, BinarySearchTreeExtension_Duplicate.Class<TValue>, AVLTree.Class<TValue[]> {
    [SymbolAVLTreeExtension_Duplicate]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TAVLTreeExtension extends AVLTreeExtension_Duplicate.Class<TValue>> 
  extends 
  AVLTreeExtension_Duplicate.Class<TValue>, Fields.Template<TValue, TAVLTreeExtension>, Methods.Template<TValue, TAVLTreeExtension>, 
  BinaryTreeExtension_Duplicate.Template<TValue, TAVLTreeExtension>, BinarySearchTreeExtension_Duplicate.Template<TValue, TAVLTreeExtension>, AVLTree.Template<TValue[], TAVLTreeExtension>
  {}

  namespace Fields {
    interface Template<TValue, TAVLTreeExtension extends AVLTreeExtension_Duplicate.Class<TValue>> {}
  }

  namespace Methods {
    interface Template<TValue, TAVLTreeExtension extends AVLTreeExtension_Duplicate.Class<TValue>> {}
  }

  interface Constructor {
    <TValue = any>(less?: StrictWeakOrdering<TValue>): Class.Constructor<AVLTreeExtension_Duplicate<TValue>, [values: TValue[]]>;
  }
}
interface AVLTreeExtension_Duplicate<TValue> extends AVLTreeExtension_Duplicate.Template<TValue, AVLTreeExtension_Duplicate<TValue>>, Fluent.Template<AVLTreeExtension_Duplicate<TValue>> {}
let methods = listMethods<AVLTreeExtension_Duplicate<any>>()();
let AVLTreeExtension_Duplicate = (function (): AVLTreeExtension_Duplicate.Constructor {
  let AVLTreeExtension_Duplicate = <TValue = any>(less: StrictWeakOrdering<TValue> = StrictWeakOrdering.less) => (
    (function (BinaryTreeExtension_Duplicate, BinarySearchTreeExtension_Duplicate, AVLTree) {
      let AVLTreeExtension_Duplicate = Class.create(function (this: AVLTreeExtension_Duplicate<TValue>, values: TValue[]) {
        (new (Fn(AVLTree))).call(this, values);
        (new (Fn(BinaryTreeExtension_Duplicate))).call(this, values);
        (new (Fn(BinarySearchTreeExtension_Duplicate))).call(this, values);
      }, prototype => pick(prototype, ...methods));
      AVLTreeExtension_Duplicate = Class.shallowExtend(BinaryTreeExtension_Duplicate, BinarySearchTreeExtension_Duplicate)(AVLTreeExtension_Duplicate);
      AVLTreeExtension_Duplicate = Class.extend(AVLTree)(AVLTreeExtension_Duplicate);
      AVLTreeExtension_Duplicate.prototype.newBinaryTree = function (this, values) {
        return new AVLTreeExtension_Duplicate(values);
      };
      return AVLTreeExtension_Duplicate;
    })(BinaryTreeExtension_Duplicate<TValue>(), BinarySearchTreeExtension_Duplicate<TValue>(less), AVLTree<TValue[]>(StrictWeakOrdering.arrayLess(less)))
  );
  return AVLTreeExtension_Duplicate;
})();
let max = StrictWeakOrdering.max<T.Int>(StrictWeakOrdering.less);

export {AVLTreeExtension_Duplicate}