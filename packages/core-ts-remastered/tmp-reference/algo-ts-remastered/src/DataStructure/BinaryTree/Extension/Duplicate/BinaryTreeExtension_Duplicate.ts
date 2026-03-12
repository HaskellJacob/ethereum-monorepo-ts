import {Class} from 'lib/Common/Class'
import {define, pick, swap, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTree} from 'lib/DataStructure/BinaryTree'
import {Vector} from 'lib/DataStructure/Vector'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinaryTreeExtension_Duplicate = Symbol('BinaryTreeExtension_Duplicate<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinaryTreeExtension_Duplicate {
  interface Class<TValue> extends BinaryTree.Class<TValue[]> {
    [SymbolBinaryTreeExtension_Duplicate]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinaryTreeExtension extends BinaryTreeExtension_Duplicate.Class<TValue>> 
  extends 
  BinaryTreeExtension_Duplicate.Class<TValue>, Fields.Template<TValue, TBinaryTreeExtension>, Methods.Template<TValue, TBinaryTreeExtension>, 
  BinaryTree.Template<TValue[], TBinaryTreeExtension> 
  {}

  namespace Fields {
    interface Template<TValue, TBinaryTreeExtension extends BinaryTreeExtension_Duplicate.Class<TValue>> {}
  }

  namespace Methods {
    interface Template<TValue, TBinaryTreeExtension extends BinaryTreeExtension_Duplicate.Class<TValue>> {}
  }

  interface Constructor {
    <TValue = any>(TValues?: TValue[]): Class.Constructor<BinaryTreeExtension_Duplicate<TValue>, [values: TValue[]]>;
  }
}
interface BinaryTreeExtension_Duplicate<TValue> extends BinaryTreeExtension_Duplicate.Template<TValue, BinaryTreeExtension_Duplicate<TValue>>, Fluent.Template<BinaryTreeExtension_Duplicate<TValue>> {}
let methods = listMethods<BinaryTreeExtension_Duplicate<any>>()(
  'setValue'
);
let BinaryTreeExtension_Duplicate = (function (): BinaryTreeExtension_Duplicate.Constructor {
  let BinaryTreeExtension_Duplicate = <TValue = any>(TValues?: TValue[]) => (
    (function (BinaryTree) {
      let BinaryTreeExtension_Duplicate = Class.extend_({BinaryTree})(_ => (
        Class.create(function (this: BinaryTreeExtension_Duplicate<TValue>, values: TValue[]) {
          (new (Fn(BinaryTree))).call(this, values);
        }, prototype => pick(prototype, ...methods))
      ));
      BinaryTreeExtension_Duplicate.prototype.newBinaryTree = function (this, value) {
        return new BinaryTreeExtension_Duplicate(value);
      };
      BinaryTreeExtension_Duplicate.prototype.setValue = function (this, value) {
        (new (Vector(this.value))).push_(...value);
      };
      return BinaryTreeExtension_Duplicate;
    })(BinaryTree<TValue[]>())
  );
  return BinaryTreeExtension_Duplicate;
})();

export {BinaryTreeExtension_Duplicate}