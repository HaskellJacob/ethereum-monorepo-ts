import {Class} from 'lib/Common/Class'
import {define, pick, create_, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTreeExtension_Duplicate} from 'lib/DataStructure/BinaryTree/Extension/Duplicate'
import {BinarySearchTree} from 'lib/DataStructure/BinarySearchTree'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {Vector} from 'lib/DataStructure/Vector'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinarySearchTreeExtension_Duplicate = Symbol('BinarySearchTreeExtension_Duplicate<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinarySearchTreeExtension_Duplicate {
  interface Class<TValue> extends BinaryTreeExtension_Duplicate.Class<TValue>, BinarySearchTree.Class<TValue[]> {
    [SymbolBinarySearchTreeExtension_Duplicate]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinarySearchTreeExtension extends BinarySearchTreeExtension_Duplicate.Class<TValue>> 
  extends 
  BinarySearchTreeExtension_Duplicate.Class<TValue>, Fields.Template<TValue, TBinarySearchTreeExtension>, Methods.Template<TValue, TBinarySearchTreeExtension>, 
  BinaryTreeExtension_Duplicate.Template<TValue, TBinarySearchTreeExtension>, BinarySearchTree.Template<TValue[], TBinarySearchTreeExtension>
  {}

  namespace Fields {
    interface Template<TValue, TBinarySearchTreeExtension extends BinarySearchTreeExtension_Duplicate.Class<TValue>> {}
  }

  namespace Methods {
    interface Template<TValue, TBinarySearchTreeExtension extends BinarySearchTreeExtension_Duplicate.Class<TValue>> {
      validateDuplicateValues: (this: TBinarySearchTreeExtension) => T.Bool;
    }
  }

  interface Constructor {
    <TValue = any>(less?: StrictWeakOrdering<TValue>): Class.Constructor<BinarySearchTreeExtension_Duplicate<TValue>, [values: TValue[]]>;
  }
}
interface BinarySearchTreeExtension_Duplicate<TValue> extends BinarySearchTreeExtension_Duplicate.Template<TValue, BinarySearchTreeExtension_Duplicate<TValue>>, Fluent.Template<BinarySearchTreeExtension_Duplicate<TValue>> {}
let methods = listMethods<BinarySearchTreeExtension_Duplicate<any>>()(
  'validateDuplicateValues'
);
let BinarySearchTreeExtension_Duplicate = (function (): BinarySearchTreeExtension_Duplicate.Constructor {
  let BinarySearchTreeExtension_Duplicate = <TValue = any>(less: StrictWeakOrdering<TValue> = StrictWeakOrdering.less) => (
    (function (BinaryTreeExtension_Duplicate, BinarySearchTree) {
      let BinarySearchTreeExtension_Duplicate = Class.create(function (this: BinarySearchTreeExtension_Duplicate<TValue>, values: TValue[]) {
        (new (Fn(BinarySearchTree))).call(this, values);
        (new (Fn(BinaryTreeExtension_Duplicate))).call(this, values);
        if (!this.validateDuplicateValues()) {
          throw new Error(`Duplicate values are invalid for treeLabel=${this.toLabel()} and values=${this.value}`);
        }
      }, prototype => pick(prototype, ...methods));
      BinarySearchTreeExtension_Duplicate = Class.shallowExtend(BinaryTreeExtension_Duplicate)(BinarySearchTreeExtension_Duplicate);
      BinarySearchTreeExtension_Duplicate = Class.extend(BinarySearchTree)(BinarySearchTreeExtension_Duplicate);
      BinarySearchTreeExtension_Duplicate.prototype.newBinaryTree = function (this, values) {
        return new BinarySearchTreeExtension_Duplicate(values);
      };
      BinarySearchTreeExtension_Duplicate.prototype.validateDuplicateValues = function (this) {
        let isValid = true;
        if (this.value.length == 0) {
          isValid = false;
        } else {
          let referenceValue = this.value[0];
          for (let i = 1, n = this.value.length; i ^ n; i++) {
            let value = this.value[i];
            if (!(isValid = isValid && !(less(referenceValue, value) || less(value, referenceValue)))) {
              break;
            }
          }
        }
        return isValid;
      };
      return BinarySearchTreeExtension_Duplicate;
    })(BinaryTreeExtension_Duplicate<TValue>(), BinarySearchTree<TValue[]>(StrictWeakOrdering.arrayLess(less)))
  );
  return BinarySearchTreeExtension_Duplicate;
})();
let max = StrictWeakOrdering.max<T.Int>(StrictWeakOrdering.less);

export {BinarySearchTreeExtension_Duplicate}