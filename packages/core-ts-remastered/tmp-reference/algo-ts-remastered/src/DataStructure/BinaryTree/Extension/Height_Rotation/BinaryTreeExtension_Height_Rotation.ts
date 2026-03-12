import {Class} from 'lib/Common/Class'
import {define, create_, pick, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTree} from 'lib/DataStructure/BinaryTree'
import {BinaryTreeExtension_Height} from 'lib/DataStructure/BinaryTree/Extension/Height'
import {BinaryTreeExtension_Rotation} from 'lib/DataStructure/BinaryTree/Extension/Rotation'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinaryTreeExtension_Height_Rotation = Symbol('BinaryTreeExtension_Height_Rotation<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinaryTreeExtension_Height_Rotation {
  interface Class<TValue> extends BinaryTreeExtension_Height.Class<TValue>, BinaryTreeExtension_Rotation.Class<TValue> {
    [SymbolBinaryTreeExtension_Height_Rotation]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinarySearchTreeExtension extends BinaryTreeExtension_Height_Rotation.Class<TValue>> 
  extends 
  BinaryTreeExtension_Height_Rotation.Class<TValue>, Fields.Template<TValue, TBinarySearchTreeExtension>, Methods.Template<TValue, TBinarySearchTreeExtension>, 
  BinaryTreeExtension_Height.Template<TValue, TBinarySearchTreeExtension>, BinaryTreeExtension_Rotation.Template<TValue, TBinarySearchTreeExtension>
  {}

  namespace Fields {
    interface Template<TValue, TBinarySearchTreeExtension extends BinaryTreeExtension_Height_Rotation.Class<TValue>> {}
  }

  namespace Methods {
    interface Template<TValue, TBinarySearchTreeExtension extends BinaryTreeExtension_Height_Rotation.Class<TValue>> {}
  }

  interface Constructor {
    <TValue = any>(less?: StrictWeakOrdering<TValue>): Class.Constructor<BinaryTreeExtension_Height_Rotation<TValue>, [value: TValue]>;
  }
}
interface BinaryTreeExtension_Height_Rotation<TValue> extends BinaryTreeExtension_Height_Rotation.Template<TValue, BinaryTreeExtension_Height_Rotation<TValue>>, Fluent.Template<BinaryTreeExtension_Height_Rotation<TValue>> {}
let methods = listMethods<BinaryTreeExtension_Height_Rotation<any>>()(
  'rotateLeft',
  'rotateRight'
);
let BinaryTreeExtension_Height_Rotation = (function (): BinaryTreeExtension_Height_Rotation.Constructor {
  let BinaryTreeExtension_Height_Rotation = <TValue = any>() => (
    (function (BinaryTreeExtension_Height, BinaryTreeExtension_Rotation, BinaryTree) {
      let BinaryTreeExtension_Height_Rotation = Class.create(function (this: BinaryTreeExtension_Height_Rotation<TValue>, value: TValue) {
        (new (Fn(BinaryTreeExtension_Height))).call(this, value);
        (new (Fn(BinaryTreeExtension_Rotation))).call(this, value);
      }, prototype => pick(prototype, ...methods));
      BinaryTreeExtension_Height_Rotation = Class.shallowExtend(BinaryTreeExtension_Rotation, BinaryTreeExtension_Height)(BinaryTreeExtension_Height_Rotation);
      BinaryTreeExtension_Height_Rotation = Class.extend(BinaryTree)(BinaryTreeExtension_Height_Rotation);
      BinaryTreeExtension_Height_Rotation.prototype.newBinaryTree = function (this, value) {
        return new BinaryTreeExtension_Height_Rotation(value);
      };
      BinaryTreeExtension_Height_Rotation.prototype.rotateLeft = function (this) {
        let [x, y, p] = (new (Fn(BinaryTreeExtension_Rotation.prototype._rotateLeft))).apply(this, []);
        return (
          apply({
            x: x as BinaryTreeExtension_Height_Rotation<TValue>,
            y: y as BinaryTreeExtension_Height_Rotation<TValue>,
            p: p as BinaryTreeExtension_Height_Rotation<TValue>,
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
      BinaryTreeExtension_Height_Rotation.prototype.rotateRight = function (this) {
        let [x, y, p] = (new (Fn(BinaryTreeExtension_Rotation.prototype._rotateRight))).apply(this, []);
        return (
          apply({
            x: x as BinaryTreeExtension_Height_Rotation<TValue>,
            y: y as BinaryTreeExtension_Height_Rotation<TValue>,
            p: p as BinaryTreeExtension_Height_Rotation<TValue>,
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
      let height: (tree: BinaryTreeExtension_Height_Rotation<TValue> | null) => T.Int;
      height = BinaryTreeExtension_Height.prototype._height;
      return BinaryTreeExtension_Height_Rotation;
    })(BinaryTreeExtension_Height<TValue>(), BinaryTreeExtension_Rotation<TValue>(), BinaryTree<TValue>())
  );
  return BinaryTreeExtension_Height_Rotation;
})();
let max = StrictWeakOrdering.max<T.Int>((a, b) => a < b);

export {BinaryTreeExtension_Height_Rotation}