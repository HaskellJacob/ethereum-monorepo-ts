import {Class} from 'lib/Common/Class'
import {define, pick, swap, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTree} from 'lib/DataStructure/BinaryTree'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinaryTreeExtension_Rotation = Symbol('BinaryTreeExtension_Rotation<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinaryTreeExtension_Rotation {
  interface Class<TValue> extends BinaryTree.Class<TValue> {
    [SymbolBinaryTreeExtension_Rotation]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinaryTreeExtension extends BinaryTreeExtension_Rotation.Class<TValue>> 
  extends 
  BinaryTreeExtension_Rotation.Class<TValue>, Fields.Template<TValue, TBinaryTreeExtension>, Methods.Template<TValue, TBinaryTreeExtension>, 
  BinaryTree.Template<TValue, TBinaryTreeExtension> 
  {}

  namespace Fields {
    interface Template<TValue, TBinaryTreeExtension extends BinaryTreeExtension_Rotation.Class<TValue>> {}
  }

  namespace Methods {
    interface Template<TValue, TBinaryTreeExtension extends BinaryTreeExtension_Rotation.Class<TValue>> {
      /** p => x => y becomes p => y => x */
      _rotateRight: (this: TBinaryTreeExtension) => [x: TBinaryTreeExtension, y: TBinaryTreeExtension, p: TBinaryTreeExtension | null];
      /** p => x => y becomes p => y => x */
      _rotateLeft: (this: TBinaryTreeExtension) => [x: TBinaryTreeExtension, y: TBinaryTreeExtension, p: TBinaryTreeExtension | null];
      rotateRight: (this: TBinaryTreeExtension) => [newRoot: TBinaryTreeExtension][0];
      rotateLeft: (this: TBinaryTreeExtension) => [newRoot: TBinaryTreeExtension][0];
    }
  }

  interface Constructor {
    <TValue = any>(TValue?: TValue): Class.Constructor<BinaryTreeExtension_Rotation<TValue>, [value: TValue]>;
  }
}
interface BinaryTreeExtension_Rotation<TValue> extends BinaryTreeExtension_Rotation.Template<TValue, BinaryTreeExtension_Rotation<TValue>>, Fluent.Template<BinaryTreeExtension_Rotation<TValue>> {}
let methods = listMethods<BinaryTreeExtension_Rotation<any>>()(
  '_rotateLeft', 
  '_rotateRight', 
  'rotateLeft', 
  'rotateRight'
);
let BinaryTreeExtension_Rotation = (function (): BinaryTreeExtension_Rotation.Constructor {
  let BinaryTreeExtension_Rotation = <TValue = any>(TValue?: TValue) => (
    (function (BinaryTree) {
      let BinaryTreeExtension_Rotation = Class.extend_({BinaryTree})(_ => (
        Class.create(function (this: BinaryTreeExtension_Rotation<TValue>, value: TValue) {
          (new (Fn(BinaryTree))).call(this, value);
        }, prototype => pick(prototype, ...methods))
      ));
      BinaryTreeExtension_Rotation.prototype.newBinaryTree = function (this, value) {
        return new BinaryTreeExtension_Rotation(value);
      };
      BinaryTreeExtension_Rotation.prototype._rotateRight = function (this) {
        type TBinaryTreeExtension = BinaryTreeExtension_Rotation<TValue>;
        let rotateRight: (x: TBinaryTreeExtension) => [x: TBinaryTreeExtension, y: TBinaryTreeExtension, p: TBinaryTreeExtension | null];
        rotateRight = x => {
          let y = x.left;
          if (y) {
            let z = y.right;
            let p = x.parent;
            let k = (new (Fn(BinaryTree.prototype.transplant))).apply(x, [y]);
            if (k !== x && k === y) {
            } else {
              let s = swap<BinaryTreeExtension_Rotation<TValue>>()({x, y}), _ = (x = s.x, y = s.y);
            }
            (new (Fn(BinaryTree.prototype.setRight))).apply(y, [x]);
            (new (Fn(BinaryTree.prototype.setLeft))).apply(x, [z]);
            return [x, y, p];
          }
          throw new Error(`Right rotation is not possible at root for label=${x.toLabel()}.`);
        }
        return rotateRight(this);
      };
      BinaryTreeExtension_Rotation.prototype._rotateLeft = function (this) {
        type TBinaryTreeExtension = BinaryTreeExtension_Rotation<TValue>;
        let rotateLeft: (x: TBinaryTreeExtension) => [x: TBinaryTreeExtension, y: TBinaryTreeExtension, p: TBinaryTreeExtension | null];
        rotateLeft = x => {
          let y = x.right;
          if (y) {
            let z = y.left;
            let p = x.parent;
            let k = (new (Fn(BinaryTree.prototype.transplant))).apply(x, [y]);
            if (k !== x && k === y) {
            } else {
              let s = swap<BinaryTreeExtension_Rotation<TValue>>()({x, y}), _ = (x = s.x, y = s.y);
            }
            (new (Fn(BinaryTree.prototype.setLeft))).apply(y, [x]);
            (new (Fn(BinaryTree.prototype.setRight))).apply(x, [z]);
            return [x, y, p];
          }
          throw new Error(`Left rotation is not possible at root for label=${x.toLabel()}.`);
        }
        return rotateLeft(this);
      };
      BinaryTreeExtension_Rotation.prototype.rotateRight = function (this) {
        return this._rotateRight()[1];
      };
      BinaryTreeExtension_Rotation.prototype.rotateLeft = function (this) {
        return this._rotateLeft()[1];
      };
      return BinaryTreeExtension_Rotation;
    })(BinaryTree<TValue>())
  );
  return BinaryTreeExtension_Rotation;
})();

export {BinaryTreeExtension_Rotation}