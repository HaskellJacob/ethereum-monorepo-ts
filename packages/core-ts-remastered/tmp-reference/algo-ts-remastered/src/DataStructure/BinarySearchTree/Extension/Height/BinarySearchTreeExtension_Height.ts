import {Class} from 'lib/Common/Class'
import {define, pick, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTreeExtension_Height} from 'lib/DataStructure/BinaryTree/Extension/Height'
import {BinarySearchTree} from 'lib/DataStructure/BinarySearchTree'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinarySearchTreeExtension_Height = Symbol('BinarySearchTreeExtension_Height<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinarySearchTreeExtension_Height {
  interface Class<TValue> extends BinaryTreeExtension_Height.Class<TValue>, BinarySearchTree.Class<TValue> {
    [SymbolBinarySearchTreeExtension_Height]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinarySearchTreeExtension_Height extends BinarySearchTreeExtension_Height.Class<TValue>> 
  extends 
  BinarySearchTreeExtension_Height.Class<TValue>, Fields.Template<TValue, TBinarySearchTreeExtension_Height>, Methods.Template<TValue, TBinarySearchTreeExtension_Height>, 
  BinaryTreeExtension_Height.Template<TValue, TBinarySearchTreeExtension_Height>, BinarySearchTree.Template<TValue, TBinarySearchTreeExtension_Height>
  {}

  namespace Fields {
    interface Template<TValue, TBinarySearchTreeExtension_Height extends BinarySearchTreeExtension_Height.Class<TValue>> {}
  }

  namespace Methods {
    interface Template<TValue, TBinarySearchTreeExtension_Height extends BinarySearchTreeExtension_Height.Class<TValue>> {}
  }

  interface Constructor {
    <TValue = any>(less?: StrictWeakOrdering<TValue>): Class.Constructor<BinarySearchTreeExtension_Height<TValue>, [value: TValue]>;
  }
}
interface BinarySearchTreeExtension_Height<TValue> extends BinarySearchTreeExtension_Height.Template<TValue, BinarySearchTreeExtension_Height<TValue>>, Fluent.Template<BinarySearchTreeExtension_Height<TValue>> {}
let methods = listMethods<BinarySearchTreeExtension_Height<any>>()();
let BinarySearchTreeExtension_Height = (function (): BinarySearchTreeExtension_Height.Constructor {
  let BinarySearchTreeExtension_Height = <TValue = any>(less: StrictWeakOrdering<TValue> = (a, b) => a < b) => (
    (function (BinaryTreeExtension_Height, BinarySearchTree) {
      let BinarySearchTreeExtension_Height = Class.create(function (this: BinarySearchTreeExtension_Height<TValue>, value: TValue) {
        (new (Fn(BinarySearchTree))).call(this, value);
        (new (Fn(BinaryTreeExtension_Height))).call(this, value);
      }, prototype => pick(prototype, ...methods));
      BinarySearchTreeExtension_Height = Class.shallowExtend(BinaryTreeExtension_Height)(BinarySearchTreeExtension_Height);
      BinarySearchTreeExtension_Height = Class.extend(BinarySearchTree)(BinarySearchTreeExtension_Height);
      BinarySearchTreeExtension_Height.prototype.newBinaryTree = function (this, value) {
        return new BinarySearchTreeExtension_Height(value);
      };
      return BinarySearchTreeExtension_Height;
    })(BinaryTreeExtension_Height<TValue>(), BinarySearchTree(less))
  );
  return BinarySearchTreeExtension_Height;
})();

export {BinarySearchTreeExtension_Height}