import {Class} from 'lib/Common/Class'
import {define, pick, create_, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTreeExtension_Height} from 'lib/DataStructure/BinaryTree/Extension/Height'
import {BinaryTreeExtension_Rotation} from 'lib/DataStructure/BinaryTree/Extension/Rotation'
import {BinaryTreeExtension_Height_Rotation} from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation'
import {BinarySearchTree} from 'lib/DataStructure/BinarySearchTree'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinarySearchTreeExtension_Height_Rotation = Symbol('BinarySearchTreeExtension_Height_Rotation<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinarySearchTreeExtension_Height_Rotation {
  interface Class<TValue> extends BinaryTreeExtension_Height_Rotation.Class<TValue>, BinarySearchTree.Class<TValue> {
    [SymbolBinarySearchTreeExtension_Height_Rotation]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinarySearchTreeExtension extends BinarySearchTreeExtension_Height_Rotation.Class<TValue>> 
  extends 
  BinarySearchTreeExtension_Height_Rotation.Class<TValue>, Fields.Template<TValue, TBinarySearchTreeExtension>, Methods.Template<TValue, TBinarySearchTreeExtension>, 
  BinaryTreeExtension_Height_Rotation.Template<TValue, TBinarySearchTreeExtension>, BinarySearchTree.Template<TValue, TBinarySearchTreeExtension>
  {}

  namespace Fields {
    interface Template<TValue, TBinarySearchTreeExtension extends BinarySearchTreeExtension_Height_Rotation.Class<TValue>> {}
  }

  namespace Methods {
    interface Template<TValue, TBinarySearchTreeExtension extends BinarySearchTreeExtension_Height_Rotation.Class<TValue>> {}
  }

  interface Constructor {
    <TValue = any>(less?: StrictWeakOrdering<TValue>): Class.Constructor<BinarySearchTreeExtension_Height_Rotation<TValue>, [value: TValue]>;
  }
}
interface BinarySearchTreeExtension_Height_Rotation<TValue> extends BinarySearchTreeExtension_Height_Rotation.Template<TValue, BinarySearchTreeExtension_Height_Rotation<TValue>>, Fluent.Template<BinarySearchTreeExtension_Height_Rotation<TValue>> {}
let methods = listMethods<BinarySearchTreeExtension_Height_Rotation<any>>()(
  'rotateLeft',
  'rotateRight',
);
let BinarySearchTreeExtension_Height_Rotation = (function (): BinarySearchTreeExtension_Height_Rotation.Constructor {
  let BinarySearchTreeExtension_Height_Rotation = <TValue = any>(less: StrictWeakOrdering<TValue> = (a, b) => a < b) => (
    (function (BinaryTreeExtension_Height, BinaryTreeExtension_Rotation, BinaryTreeExtension_Height_Rotation, BinarySearchTree) {
      let BinarySearchTreeExtension_Height_Rotation = Class.create(function (this: BinarySearchTreeExtension_Height_Rotation<TValue>, value: TValue) {
        (new (Fn(BinarySearchTree))).call(this, value);
        (new (Fn(BinaryTreeExtension_Height_Rotation))).call(this, value);
      }, prototype => pick(prototype, ...methods));
      BinarySearchTreeExtension_Height_Rotation = Class.shallowExtend(
        BinaryTreeExtension_Height, BinaryTreeExtension_Rotation, BinaryTreeExtension_Height_Rotation
      )(BinarySearchTreeExtension_Height_Rotation);
      BinarySearchTreeExtension_Height_Rotation = Class.extend(
        BinarySearchTree
      )(BinarySearchTreeExtension_Height_Rotation);
      BinarySearchTreeExtension_Height_Rotation.prototype.newBinaryTree = function (this, value) {
        return new BinarySearchTreeExtension_Height_Rotation(value);
      };
      BinarySearchTreeExtension_Height_Rotation.prototype.rotateLeft = function (this) {
        let [x, y, p] = (new (Fn(BinaryTreeExtension_Height_Rotation.prototype._rotateLeft))).apply(this, []);
        return (
          apply({
            x: x as BinarySearchTreeExtension_Height_Rotation<TValue>,
            y: y as BinarySearchTreeExtension_Height_Rotation<TValue>,
            p: p as BinarySearchTreeExtension_Height_Rotation<TValue>,
          })(({x, y, p}) => {
            x._updateHeight();
            y._updateHeight();
            if (p && height(p) ^ (max(height(p.left), height(p.right)) + 1)) {
              p._updateHeightRecursively();
            }
            return y;
          })
        );
      };
      BinarySearchTreeExtension_Height_Rotation.prototype.rotateRight = function (this) {
        let [x, y, p] = (new (Fn(BinaryTreeExtension_Height_Rotation.prototype._rotateRight))).apply(this, []);
        return (
          apply({
            x: x as BinarySearchTreeExtension_Height_Rotation<TValue>,
            y: y as BinarySearchTreeExtension_Height_Rotation<TValue>,
            p: p as BinarySearchTreeExtension_Height_Rotation<TValue>,
          })(({x, y, p}) => {
            x._updateHeight();
            y._updateHeight();
            if (p && height(p) ^ (max(height(p.left), height(p.right)) + 1)) {
              p._updateHeightRecursively();
            }
            return y;
          })
        );
      };
      let height: (tree: BinarySearchTreeExtension_Height_Rotation<TValue> | null) => T.Int;
      height = BinaryTreeExtension_Height_Rotation.prototype._height;
      return BinarySearchTreeExtension_Height_Rotation;
    })(BinaryTreeExtension_Height<TValue>(), BinaryTreeExtension_Rotation<TValue>(), BinaryTreeExtension_Height_Rotation<TValue>(), BinarySearchTree(less))
  );
  return BinarySearchTreeExtension_Height_Rotation;
})();
let max = StrictWeakOrdering.max<T.Int>((a, b) => a < b);

export {BinarySearchTreeExtension_Height_Rotation}