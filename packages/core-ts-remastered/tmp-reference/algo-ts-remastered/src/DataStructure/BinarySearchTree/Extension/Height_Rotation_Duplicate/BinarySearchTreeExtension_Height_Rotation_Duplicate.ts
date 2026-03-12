import {Class} from 'lib/Common/Class'
import {define, pick, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTreeExtension_Height_Rotation_Duplicate} from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation_Duplicate'
import {BinarySearchTreeExtension_Duplicate} from 'lib/DataStructure/BinarySearchTree/Extension/Duplicate'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {Vector} from 'lib/DataStructure/Vector'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinarySearchTreeExtension_Height_Rotation_Duplicate = Symbol('BinarySearchTreeExtension_Height_Rotation_Duplicate<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinarySearchTreeExtension_Height_Rotation_Duplicate {
  interface Class<TValue> extends BinaryTreeExtension_Height_Rotation_Duplicate.Class<TValue>, BinarySearchTreeExtension_Duplicate.Class<TValue> {
    [SymbolBinarySearchTreeExtension_Height_Rotation_Duplicate]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinarySearchTreeExtension extends BinarySearchTreeExtension_Height_Rotation_Duplicate.Class<TValue>> 
  extends 
  BinarySearchTreeExtension_Height_Rotation_Duplicate.Class<TValue>, Fields.Template<TValue, TBinarySearchTreeExtension>, Methods.Template<TValue, TBinarySearchTreeExtension>, 
  BinaryTreeExtension_Height_Rotation_Duplicate.Template<TValue, TBinarySearchTreeExtension>, BinarySearchTreeExtension_Duplicate.Template<TValue, TBinarySearchTreeExtension>
  {}

  namespace Fields {
    interface Template<TValue, TBinarySearchTreeExtension extends BinarySearchTreeExtension_Height_Rotation_Duplicate.Class<TValue>> {}
  }

  namespace Methods {
    interface Template<TValue, TBinarySearchTreeExtension extends BinarySearchTreeExtension_Height_Rotation_Duplicate.Class<TValue>> {}
  }

  interface Constructor {
    <TValue = any>(less?: StrictWeakOrdering<TValue>): Class.Constructor<BinarySearchTreeExtension_Height_Rotation_Duplicate<TValue>, [values: TValue[]]>;
  }
}
interface BinarySearchTreeExtension_Height_Rotation_Duplicate<TValue> extends BinarySearchTreeExtension_Height_Rotation_Duplicate.Template<TValue, BinarySearchTreeExtension_Height_Rotation_Duplicate<TValue>>, Fluent.Template<BinarySearchTreeExtension_Height_Rotation_Duplicate<TValue>> {}
let methods = listMethods<BinarySearchTreeExtension_Height_Rotation_Duplicate<any>>()();
let BinarySearchTreeExtension_Height_Rotation_Duplicate = (function (): BinarySearchTreeExtension_Height_Rotation_Duplicate.Constructor {
  let BinarySearchTreeExtension_Height_Rotation_Duplicate = <TValue = any>(less: StrictWeakOrdering<TValue> = StrictWeakOrdering.less) => (
    (function (BinaryTreeExtension_Height_Rotation_Duplicate, BinarySearchTreeExtension_Duplicate) {
      let BinarySearchTreeExtension_Height_Rotation_Duplicate = Class.extend(BinarySearchTreeExtension_Duplicate, BinaryTreeExtension_Height_Rotation_Duplicate)(
        Class.create(function (this: BinarySearchTreeExtension_Height_Rotation_Duplicate<TValue>, values: TValue[]) {
          (new (Fn(BinarySearchTreeExtension_Duplicate))).call(this, values);
          (new (Fn(BinaryTreeExtension_Height_Rotation_Duplicate))).call(this, values);
        }, prototype => pick(prototype, ...methods))
      );
      BinarySearchTreeExtension_Height_Rotation_Duplicate.prototype.newBinaryTree = function (this, value) {
        return new BinarySearchTreeExtension_Height_Rotation_Duplicate(value);
      };
      return BinarySearchTreeExtension_Height_Rotation_Duplicate;
    })(BinaryTreeExtension_Height_Rotation_Duplicate<TValue>(), BinarySearchTreeExtension_Duplicate<TValue>(less))
  );
  return BinarySearchTreeExtension_Height_Rotation_Duplicate;
})();
let max = StrictWeakOrdering.max<T.Int>(StrictWeakOrdering.less);

export {BinarySearchTreeExtension_Height_Rotation_Duplicate}