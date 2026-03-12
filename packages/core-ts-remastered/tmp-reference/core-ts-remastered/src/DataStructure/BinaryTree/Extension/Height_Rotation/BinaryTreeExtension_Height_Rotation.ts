import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Fluent, FluentMixin, FluentSymbols} from 'lib/DataStructure/Fluent'
import {NAryTree, NAryTreeMixin, NAryTreeSymbols} from 'lib/DataStructure/NAryTree'
import {BinaryTree, BinaryTreeMixin, BinaryTreeSymbols} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {BinaryTreeExtension_Height, BinaryTreeExtension_Height_Mixin, BinaryTreeExtension_Height_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Height/BinaryTreeExtension_Height'
import {BinaryTreeExtension_Rotation, BinaryTreeExtension_Rotation_Mixin, BinaryTreeExtension_Rotation_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Rotation/BinaryTreeExtension_Rotation'
import {VectorES6 as Vector} from 'lib/DataStructure/Vector'

interface BinaryTreeExtension_Height_Rotation_Symbols {
  readonly BinaryTreeExtension_Height_Rotation: unique symbol;
  readonly TValue: unique symbol;
}
const BinaryTreeExtension_Height_Rotation_Symbols = {
  BinaryTreeExtension_Height_Rotation: Symbol('BinaryTreeExtension_Height_Rotation<TValue>'),
  TValue: Symbol('TValue'),
} as BinaryTreeExtension_Height_Rotation_Symbols;
let _ = BinaryTreeExtension_Height_Rotation_Symbols;
let _0 = BinaryTreeExtension_Height_Symbols;
let _1 = BinaryTreeExtension_Rotation_Symbols;
let _2 = BinaryTreeSymbols;

declare namespace BinaryTreeExtension_Height_Rotation {
  interface Class<TValue>
  extends 
  BinaryTreeExtension_Height.Class<TValue>,
  BinaryTreeExtension_Rotation.Class<TValue> {
    [_.BinaryTreeExtension_Height_Rotation]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TBinaryTreeExtension extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> 
  extends 
  BinaryTreeExtension_Height_Rotation.Class<TValue>,
  BinaryTreeExtension_Height.Template<TValue, TBinaryTreeExtension>,
  BinaryTreeExtension_Rotation.Template<TValue, TBinaryTreeExtension> {
    
  }
  type Constructor = <TValue = T.Any>() => C.Class<BinaryTreeExtension_Height_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
  interface Static {
  }
  namespace Base {
    interface Template0<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    BinaryTreeExtension_Height.Template<TValue, TBinaryTree>, BinaryTreeExtension_Height.Base.Template<TValue, TBinaryTree> {
    }
    interface Template1<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    BinaryTreeExtension_Rotation.Template<TValue, TBinaryTree>, BinaryTreeExtension_Rotation.Base.Template<TValue, TBinaryTree> {
    }
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    Template0<TValue, TBinaryTree>,
    Template1<TValue, TBinaryTree> {
    }
  }
  interface Base0<TValue> extends Base.Template0<TValue> {}
  interface Base1<TValue> extends Base.Template1<TValue> {}
}
interface BinaryTreeExtension_Height_Rotation<TValue = T.Any>
  extends 
  BinaryTreeExtension_Height_Rotation.Template<TValue, BinaryTreeExtension_Height_Rotation<TValue>>, BinaryTreeExtension_Height_Rotation.Base.Template<TValue, BinaryTreeExtension_Height_Rotation<TValue>>,
  Fluent.Template<BinaryTreeExtension_Height_Rotation<TValue>>, Fluent.Base.Template<BinaryTreeExtension_Height_Rotation<TValue>> {
}
let BinaryTreeExtension_Height_Rotation_Mixin = <TValue>() => new C.Mixin<
  C.Class<BinaryTreeExtension_Height_Rotation<TValue>>,
  C.Class<BinaryTreeExtension_Height_Rotation.Base0<TValue>> |
  C.Class<BinaryTreeExtension_Height_Rotation.Base1<TValue>>
>(
  (SuperClass, enhanceThis) => (
    U.apply(P.Tuple(
      BinaryTree<TValue>(), BinaryTreeExtension_Height<TValue>(), BinaryTreeExtension_Rotation<TValue>(),
      BinaryTreeExtension_Height.height
    ))
    (([
      BinaryTree, BinaryTreeExtension_Height, BinaryTreeExtension_Rotation,
      height,
    ]) => {
      let BinaryTreeExtension_Height_Rotation = new C.Class<BinaryTreeExtension_Height_Rotation<TValue>>(
        function (this) {
          this[_.BinaryTreeExtension_Height_Rotation] = true;
          this[_.TValue] = U.placeholder();
        }
      );
      BinaryTreeExtension_Height_Rotation.prototype.rotateRight = function (this) {
        let [x, y, p] = new C.Fn(BinaryTreeExtension_Rotation.prototype[_1.rotateRight]).apply(this, []);
        return (
          U.apply({
            x: x as BinaryTreeExtension_Height_Rotation<TValue>,
            y: y as BinaryTreeExtension_Height_Rotation<TValue>,
            p: p as BinaryTreeExtension_Height_Rotation<TValue>,
          })(({x, y, p}) => {
            x[_0.updateHeight]();
            y[_0.updateHeight]();
            if (p && height(p) ^ (max(height(p[_2.left]), height(p[_2.right])) + 1)) {
              p[_0.updateAncestralHeight]();
            }
            return y;
          })
        );
      };
      BinaryTreeExtension_Height_Rotation.prototype.rotateLeft = function (this) {
        let [x, y, p] = new C.Fn(BinaryTreeExtension_Rotation.prototype[_1.rotateLeft]).apply(this, []);
        return (
          U.apply({
            x: x as BinaryTreeExtension_Height_Rotation<TValue>,
            y: y as BinaryTreeExtension_Height_Rotation<TValue>,
            p: p as BinaryTreeExtension_Height_Rotation<TValue>,
          })(({x, y, p}) => {
            x[_0.updateHeight]();
            y[_0.updateHeight]();
            if (p && height(p) ^ (max(height(p[_2.left]), height(p[_2.right])) + 1)) {
              p[_0.updateAncestralHeight]();
            }
            return y;
          })
        );
      };
      return BinaryTreeExtension_Height_Rotation;
    })
  )
);
let BinaryTreeExtension_Height_Rotation = (function (): BinaryTreeExtension_Height_Rotation.Constructor & BinaryTreeExtension_Height_Rotation.Static {
  let BinaryTreeExtension_Height_Rotation: BinaryTreeExtension_Height_Rotation.Constructor;
  BinaryTreeExtension_Height_Rotation = <TValue>() => (function () {
    let BinaryTreeExtension_Height_Rotation: C.Class<BinaryTreeExtension_Height_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
    let BinaryTreeBase = BinaryTree.Base<TValue>();
    BinaryTreeBase.prototype.newBinaryTree = value => new (BinaryTreeExtension_Height_Rotation_Alias<typeof value>())(value);
    BinaryTreeExtension_Height_Rotation = (
      C.mix(BinaryTreeBase)
      .with(
        NAryTreeMixin, BinaryTreeMixin<TValue>(), 
        FluentMixin,
      )
      .with(
        BinaryTreeExtension_Height_Mixin<TValue>(), BinaryTreeExtension_Rotation_Mixin<TValue>(), 
      )
      .with(
        BinaryTreeExtension_Height_Rotation_Mixin<TValue>(),
      )
      .Class()
    );
    return BinaryTreeExtension_Height_Rotation;
  })();
  return P.Object.assign(BinaryTreeExtension_Height_Rotation, {
  });
})();
let BinaryTreeExtension_Height_Rotation_Alias = BinaryTreeExtension_Height_Rotation;
let max = C.StrictWeakOrdering.max<T.Int>((a, b) => a < b);

export {BinaryTreeExtension_Height_Rotation, BinaryTreeExtension_Height_Rotation_Mixin, BinaryTreeExtension_Height_Rotation_Symbols}