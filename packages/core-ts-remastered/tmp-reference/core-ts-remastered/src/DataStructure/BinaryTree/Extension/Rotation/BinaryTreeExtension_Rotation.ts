import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Fluent, FluentMixin, FluentSymbols} from 'lib/DataStructure/Fluent'
import {NAryTree, NAryTreeMixin, NAryTreeSymbols} from 'lib/DataStructure/NAryTree'
import {BinaryTree, BinaryTreeMixin, BinaryTreeSymbols} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {VectorES6 as Vector} from 'lib/DataStructure/Vector'

interface BinaryTreeExtension_Rotation_Symbols {
  readonly BinaryTreeExtension_Rotation: unique symbol;
  readonly TValue: unique symbol;
  readonly rotateLeft: unique symbol;
  readonly rotateRight: unique symbol;
}
const BinaryTreeExtension_Rotation_Symbols = {
  BinaryTreeExtension_Rotation: Symbol('BinaryTreeExtension_Rotation<TValue>'),
  TValue: Symbol('TValue'),
  rotateLeft: Symbol('rotateLeft'),
  rotateRight: Symbol('rotateRight'),
} as BinaryTreeExtension_Rotation_Symbols;
let _ = BinaryTreeExtension_Rotation_Symbols;
let _0 = BinaryTreeSymbols;

declare namespace BinaryTreeExtension_Rotation {
  interface Class<TValue> extends BinaryTree.Class<TValue> {
    [_.BinaryTreeExtension_Rotation]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TBinaryTreeExtension extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> 
  extends 
  BinaryTreeExtension_Rotation.Class<TValue>,
  BinaryTree.Template<TValue, TBinaryTreeExtension> {
    /** p => x => y becomes p => y => x */
    [_.rotateRight]: (this: TBinaryTreeExtension) => [x: TBinaryTreeExtension, y: TBinaryTreeExtension, p: TBinaryTreeExtension | null];
    /** p => x => y becomes p => y => x */
    [_.rotateLeft]: (this: TBinaryTreeExtension) => [x: TBinaryTreeExtension, y: TBinaryTreeExtension, p: TBinaryTreeExtension | null];
    rotateRight: (this: TBinaryTreeExtension) => [newRoot: TBinaryTreeExtension][0];
    rotateLeft: (this: TBinaryTreeExtension) => [newRoot: TBinaryTreeExtension][0];
  }
  type Constructor = <TValue = T.Any>() => C.Class<BinaryTreeExtension_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
  interface Static {
  }
  namespace Base {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    BinaryTree.Template<TValue, TBinaryTree>, BinaryTree.Base.Template<TValue, TBinaryTree> {}
  }
  interface Base<TValue> extends Base.Template<TValue> {}
}
interface BinaryTreeExtension_Rotation<TValue = T.Any>
extends 
BinaryTreeExtension_Rotation.Template<TValue, BinaryTreeExtension_Rotation<TValue>>, BinaryTreeExtension_Rotation.Base.Template<TValue, BinaryTreeExtension_Rotation<TValue>>,
Fluent.Template<BinaryTreeExtension_Rotation<TValue>>, Fluent.Base.Template<BinaryTreeExtension_Rotation<TValue>> {
}
let BinaryTreeExtension_Rotation_Mixin = <TValue>() => new C.Mixin<
  C.Class<BinaryTreeExtension_Rotation<TValue>>, 
  C.Class<BinaryTreeExtension_Rotation.Base<TValue>>
>(
  (SuperClass, enhanceThis) => (
    U.apply(P.Tuple(BinaryTree<TValue>()))
    (([BinaryTree]) => {
      let BinaryTreeExtension_Rotation = new C.Class<BinaryTreeExtension_Rotation<TValue>>(
        function (this) {
          this[_.BinaryTreeExtension_Rotation] = true;
          this[_.TValue] = U.placeholder();
        }
      );
      BinaryTreeExtension_Rotation.prototype[_.rotateRight] = function (this) {
        type TBinaryTreeExtension = BinaryTreeExtension_Rotation<TValue>;
        let rotateRight: (x: TBinaryTreeExtension) => [x: TBinaryTreeExtension, y: TBinaryTreeExtension, p: TBinaryTreeExtension | null];
        rotateRight = x => {
          let y = x[_0.left];
          if (y) {
            let z = y[_0.right];
            let p = x[_0.parent];
            let k = new C.Fn(BinaryTree.prototype.transplant).apply(x, [y]);
            if (k !== x && k === y) {
            } else {
              let s = U.swap<BinaryTreeExtension_Rotation<TValue>>()({x, y}), _ = (x = s.x, y = s.y);
            }
            new C.Fn(BinaryTree.prototype.setRight).apply(y, [x]);
            new C.Fn(BinaryTree.prototype.setLeft).apply(x, [z]);
            return [x, y, p];
          }
          throw new Error(`Right rotation is not possible at root for label=${x.toLabel()}.`);
        }
        return rotateRight(this);
      };
      BinaryTreeExtension_Rotation.prototype[_.rotateLeft] = function (this) {
        type TBinaryTreeExtension = BinaryTreeExtension_Rotation<TValue>;
        let rotateLeft: (x: TBinaryTreeExtension) => [x: TBinaryTreeExtension, y: TBinaryTreeExtension, p: TBinaryTreeExtension | null];
        rotateLeft = x => {
          let y = x[_0.right];
          if (y) {
            let z = y[_0.left];
            let p = x[_0.parent];
            let k = new C.Fn(BinaryTree.prototype.transplant).apply(x, [y]);
            if (k !== x && k === y) {
            } else {
              let s = U.swap<BinaryTreeExtension_Rotation<TValue>>()({x, y}), _ = (x = s.x, y = s.y);
            }
            new C.Fn(BinaryTree.prototype.setLeft).apply(y, [x]);
            new C.Fn(BinaryTree.prototype.setRight).apply(x, [z]);
            return [x, y, p];
          }
          throw new Error(`Left rotation is not possible at root for label=${x.toLabel()}.`);
        }
        return rotateLeft(this);
      };
      BinaryTreeExtension_Rotation.prototype.rotateRight = function (this) {
        return this[_.rotateRight]()[1];
      };
      BinaryTreeExtension_Rotation.prototype.rotateLeft = function (this) {
        return this[_.rotateLeft]()[1];
      };
      return BinaryTreeExtension_Rotation;
    })
  )
);
let BinaryTreeExtension_Rotation = (function (): BinaryTreeExtension_Rotation.Constructor & BinaryTreeExtension_Rotation.Static {
  let BinaryTreeExtension_Rotation: BinaryTreeExtension_Rotation.Constructor;
  BinaryTreeExtension_Rotation = <TValue>() => (function () {
    let BinaryTreeExtension_Rotation: C.Class<BinaryTreeExtension_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
    let BinaryTreeBase = BinaryTree.Base<TValue>();
    BinaryTreeBase.prototype.newBinaryTree = value => new (BinaryTreeExtension_Rotation_Alias<typeof value>())(value);
    BinaryTreeExtension_Rotation = (
      C.mix(BinaryTreeBase)
      .with(
        NAryTreeMixin, BinaryTreeMixin<TValue>(),
        FluentMixin,
      )
      .with(
        BinaryTreeExtension_Rotation_Mixin<TValue>(), 
      )
      .Class()
    );
    return BinaryTreeExtension_Rotation;
  })();
  return P.Object.assign(BinaryTreeExtension_Rotation, {
  });
})();
let BinaryTreeExtension_Rotation_Alias = BinaryTreeExtension_Rotation;

export {BinaryTreeExtension_Rotation, BinaryTreeExtension_Rotation_Mixin, BinaryTreeExtension_Rotation_Symbols}