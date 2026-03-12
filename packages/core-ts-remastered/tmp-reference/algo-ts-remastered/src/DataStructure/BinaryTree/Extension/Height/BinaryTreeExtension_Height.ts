import {Class} from 'lib/Common/Class'
import {define, pick, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTree} from 'lib/DataStructure/BinaryTree'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinaryTreeExtension_Height = Symbol('BinaryTreeExtension_Height<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinaryTreeExtension_Height {
  interface Class<TValue> extends BinaryTree.Class<TValue> {
    [SymbolBinaryTreeExtension_Height]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinaryTreeExtension extends BinaryTreeExtension_Height.Class<TValue>> 
  extends 
  BinaryTreeExtension_Height.Class<TValue>, Fields.Template<TValue, TBinaryTreeExtension>, Methods.Template<TValue, TBinaryTreeExtension>, 
  BinaryTree.Template<TValue, TBinaryTreeExtension> 
  {}

  namespace Fields {
    interface Template<TValue, TBinaryTreeExtension extends BinaryTreeExtension_Height.Class<TValue>> {
      height: T.Int;
    }
  }

  namespace Methods {
    interface Template<TValue, TBinaryTreeExtension extends BinaryTreeExtension_Height.Class<TValue>> {
      _updateHeight: (this: TBinaryTreeExtension) => void;
      _updateHeightRecursively: (this: TBinaryTreeExtension) => void;
      _height: (this: TBinaryTreeExtension, tree: TBinaryTreeExtension | null) => T.Int;
    }
  }

  interface Constructor {
    <TValue = any>(TValue?: TValue): Class.Constructor<BinaryTreeExtension_Height<TValue>, [value: TValue]>;
  }
}
interface BinaryTreeExtension_Height<TValue> extends BinaryTreeExtension_Height.Template<TValue, BinaryTreeExtension_Height<TValue>>, Fluent.Template<BinaryTreeExtension_Height<TValue>> {}
let methods = listMethods<BinaryTreeExtension_Height<any>>()(
  'toLabel', 
  'setLeft', 
  'setRight', 
  'transplant', 
  '_updateHeight', 
  '_updateHeightRecursively', 
  '_height'
);
let BinaryTreeExtension_Height = (function (): BinaryTreeExtension_Height.Constructor {
  let BinaryTreeExtension_Height = <TValue = any>(TValue?: TValue) => (
    (function (BinaryTree) {
      let BinaryTreeExtension_Height = Class.extend_({BinaryTree})(_ => (
        Class.create(function (this: BinaryTreeExtension_Height<TValue>, value: TValue) {
          (new (Fn(BinaryTree))).call(this, value);
          this.height = 0;
        }, prototype => pick(prototype, ...methods))
      ));
      BinaryTreeExtension_Height.prototype.newBinaryTree = function (this, value) {
        return new BinaryTreeExtension_Height(value);
      };
      BinaryTreeExtension_Height.prototype.toLabel = function (this) {
        if (this.isNull()) {
          return 'null';
        }
        return `'${this.value}'-${this.height}`;
      };
      BinaryTreeExtension_Height.prototype.setLeft = function (this, left) {
        (new (Fn(BinaryTree.prototype.setLeft))).call(this, left);
        this._updateHeightRecursively();
      };
      BinaryTreeExtension_Height.prototype.setRight = function (this, right) {
        (new (Fn(BinaryTree.prototype.setRight))).call(this, right);
        this._updateHeightRecursively();
      };
      BinaryTreeExtension_Height.prototype.transplant = function (this, replacer) {
        let replacerOrThis = (new (Fn(BinaryTree.prototype.transplant))).call(this, replacer) as BinaryTreeExtension_Height<TValue> | null;
        if (replacerOrThis && replacerOrThis !== this) {
          replacerOrThis._updateHeightRecursively();
        }
        this._updateHeightRecursively();
        return replacerOrThis;
      };
      BinaryTreeExtension_Height.prototype._updateHeight = function (this) {
        this.height = max(height(this.left), height(this.right)) + 1;
      };
      BinaryTreeExtension_Height.prototype._updateHeightRecursively = function (this) {
        let pointer: BinaryTreeExtension_Height<TValue> | null = this;
        while (pointer) {
          pointer._updateHeight();
          pointer = pointer.parent;
        }
      };
      BinaryTreeExtension_Height.prototype._height = function (this, tree) {
        return height(tree);
      };
      let max = StrictWeakOrdering.max<T.Int>((a, b) => a < b);
      let height: (tree: BinaryTreeExtension_Height<TValue> | null) => T.Int;
      height = tree => tree ? tree.height : -1;
      return BinaryTreeExtension_Height;
    })(BinaryTree<TValue>())
  );
  return BinaryTreeExtension_Height;
})();

export {BinaryTreeExtension_Height}