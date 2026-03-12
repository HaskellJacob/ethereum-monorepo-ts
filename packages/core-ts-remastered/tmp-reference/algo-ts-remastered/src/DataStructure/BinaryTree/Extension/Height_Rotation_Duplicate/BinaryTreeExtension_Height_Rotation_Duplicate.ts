import {Class} from 'lib/Common/Class'
import {define, pick, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTreeExtension_Height_Rotation} from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation'
import {BinaryTreeExtension_Duplicate} from 'lib/DataStructure/BinaryTree/Extension/Duplicate'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinaryTreeExtension_Height_Rotation_Duplicate = Symbol('BinaryTreeExtension_Height_Rotation_Duplicate<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinaryTreeExtension_Height_Rotation_Duplicate {
  interface Class<TValue> extends BinaryTreeExtension_Height_Rotation.Class<TValue[]>, BinaryTreeExtension_Duplicate.Class<TValue> {
    [SymbolBinaryTreeExtension_Height_Rotation_Duplicate]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinarySearchTreeExtension extends BinaryTreeExtension_Height_Rotation_Duplicate.Class<TValue>> 
  extends 
  BinaryTreeExtension_Height_Rotation_Duplicate.Class<TValue>, Fields.Template<TValue, TBinarySearchTreeExtension>, Methods.Template<TValue, TBinarySearchTreeExtension>, 
  BinaryTreeExtension_Height_Rotation.Template<TValue[], TBinarySearchTreeExtension>, BinaryTreeExtension_Duplicate.Template<TValue, TBinarySearchTreeExtension>
  {}

  namespace Fields {
    interface Template<TValue, TBinarySearchTreeExtension extends BinaryTreeExtension_Height_Rotation_Duplicate.Class<TValue>> {}
  }

  namespace Methods {
    interface Template<TValue, TBinarySearchTreeExtension extends BinaryTreeExtension_Height_Rotation_Duplicate.Class<TValue>> {}
  }

  interface Constructor {
    <TValue = any>(less?: StrictWeakOrdering<TValue>): Class.Constructor<BinaryTreeExtension_Height_Rotation_Duplicate<TValue>, [values: TValue[]]>;
  }
}
interface BinaryTreeExtension_Height_Rotation_Duplicate<TValue> extends BinaryTreeExtension_Height_Rotation_Duplicate.Template<TValue, BinaryTreeExtension_Height_Rotation_Duplicate<TValue>>, Fluent.Template<BinaryTreeExtension_Height_Rotation_Duplicate<TValue>> {}
let methods = listMethods<BinaryTreeExtension_Height_Rotation_Duplicate<any>>()();
let BinaryTreeExtension_Height_Rotation_Duplicate = (function (): BinaryTreeExtension_Height_Rotation_Duplicate.Constructor {
  let BinaryTreeExtension_Height_Rotation_Duplicate = <TValue = any>() => (
    (function (BinaryTreeExtension_Height_Rotation, BinaryTreeExtension_Duplicate) {
      let BinaryTreeExtension_Height_Rotation_Duplicate = Class.create(function (this: BinaryTreeExtension_Height_Rotation_Duplicate<TValue>, values: TValue[]) {
        (new (Fn(BinaryTreeExtension_Height_Rotation))).call(this, values);
        (new (Fn(BinaryTreeExtension_Duplicate))).call(this, values);
      }, prototype => pick(prototype, ...methods));
      BinaryTreeExtension_Height_Rotation_Duplicate = Class.shallowExtend(BinaryTreeExtension_Duplicate)(BinaryTreeExtension_Height_Rotation_Duplicate);
      BinaryTreeExtension_Height_Rotation_Duplicate = Class.extend(BinaryTreeExtension_Height_Rotation)(BinaryTreeExtension_Height_Rotation_Duplicate);
      BinaryTreeExtension_Height_Rotation_Duplicate.prototype.newBinaryTree = function (this, value) {
        return new BinaryTreeExtension_Height_Rotation_Duplicate(value);
      };
      return BinaryTreeExtension_Height_Rotation_Duplicate;
    })(BinaryTreeExtension_Height_Rotation<TValue[]>(), BinaryTreeExtension_Duplicate<TValue>())
  );
  return BinaryTreeExtension_Height_Rotation_Duplicate;
})();
let max = StrictWeakOrdering.max<T.Int>((a, b) => a < b);

export {BinaryTreeExtension_Height_Rotation_Duplicate}