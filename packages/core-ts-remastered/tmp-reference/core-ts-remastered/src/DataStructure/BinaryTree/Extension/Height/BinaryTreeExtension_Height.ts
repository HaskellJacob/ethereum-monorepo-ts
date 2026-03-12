import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Fluent, FluentMixin, FluentSymbols} from 'lib/DataStructure/Fluent'
import {NAryTree, NAryTreeMixin, NAryTreeSymbols} from 'lib/DataStructure/NAryTree'
import {BinaryTree, BinaryTreeMixin, BinaryTreeSymbols} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {VectorES6 as Vector} from 'lib/DataStructure/Vector'

interface BinaryTreeExtension_Height_Symbols {
  readonly BinaryTreeExtension_Height: unique symbol;
  readonly TValue: unique symbol;
  readonly height: unique symbol;
  readonly updateHeight: unique symbol;
  readonly updateAncestralHeight: unique symbol;
}
const BinaryTreeExtension_Height_Symbols = {
  BinaryTreeExtension_Height: Symbol('BinaryTreeExtension_Height<TValue>'),
  TValue: Symbol('TValue'),
  height: Symbol('height'),
  updateHeight: Symbol('updateHeight'),
  updateAncestralHeight: Symbol('updateAncestralHeight'),
} as BinaryTreeExtension_Height_Symbols;
let _ = BinaryTreeExtension_Height_Symbols;
let _0 = BinaryTreeSymbols;

declare namespace BinaryTreeExtension_Height {
  interface Class<TValue> extends BinaryTree.Class<TValue> {
    [_.BinaryTreeExtension_Height]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TBinaryTreeExtension extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> 
  extends 
  BinaryTreeExtension_Height.Class<TValue>,
  BinaryTree.Template<TValue, TBinaryTreeExtension> {
    [_.height]: T.Int;
    [_.updateHeight]: (this: TBinaryTreeExtension) => void;
    [_.updateAncestralHeight]: (this: TBinaryTreeExtension) => void;
  }
  type Constructor = <TValue = T.Any>() => C.Class<BinaryTreeExtension_Height<TValue>> & C.Class<{}, [value: TValue]>;
  interface Static {
    height: (tree: BinaryTreeExtension_Height | null) => T.Int;
  }
  namespace Base {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    BinaryTree.Template<TValue, TBinaryTree>, BinaryTree.Base.Template<TValue, TBinaryTree> {}
  }
  interface Base<TValue> extends Base.Template<TValue> {}
}
interface BinaryTreeExtension_Height<TValue = T.Any>
  extends 
  BinaryTreeExtension_Height.Template<TValue, BinaryTreeExtension_Height<TValue>>, BinaryTreeExtension_Height.Base.Template<TValue, BinaryTreeExtension_Height<TValue>>,
  Fluent.Template<BinaryTreeExtension_Height<TValue>>, Fluent.Base.Template<BinaryTreeExtension_Height<TValue>> {
}
let BinaryTreeExtension_Height_Mixin = <TValue>() => new C.Mixin<
  C.Class<BinaryTreeExtension_Height<TValue>>, 
  C.Class<BinaryTreeExtension_Height.Base<TValue>>
>(
  (SuperClass, enhanceThis) => (
    U.apply(P.Tuple(BinaryTree<TValue>()))
    (([BinaryTree]) => {
      let {height} = BinaryTreeExtension_Height_Alias;
      let BinaryTreeExtension_Height = new C.Class<BinaryTreeExtension_Height<TValue>>(
        function (this) {
          this[_.BinaryTreeExtension_Height] = true;
          this[_.TValue] = U.placeholder();
          this[_.height] = 0;
        }
      );
      BinaryTreeExtension_Height.prototype.toLabel = function (this) {
        if (this.isNull()) {
          return 'null';
        }
        return `'${this[_0.value]}'-${this[_.height]}`;
      };
      BinaryTreeExtension_Height.prototype.setLeft = function (this, left) {
        new C.Fn(BinaryTree.prototype.setLeft).call(this, left);
        this[_.updateAncestralHeight]();
      };
      BinaryTreeExtension_Height.prototype.setRight = function (this, right) {
        new C.Fn(BinaryTree.prototype.setRight).call(this, right);
        this[_.updateAncestralHeight]();
      };
      BinaryTreeExtension_Height.prototype.transplant = function (this, replacer) {
        let replacerOrThis = new C.Fn(BinaryTree.prototype.transplant).call(this, replacer) as BinaryTreeExtension_Height<TValue> | null;
        if (replacerOrThis && replacerOrThis !== this) {
          replacerOrThis[_.updateAncestralHeight]();
        }
        this[_.updateAncestralHeight]();
        return replacerOrThis;
      };
      BinaryTreeExtension_Height.prototype[_.updateHeight] = function (this) {
        this[_.height] = max(height(this[_0.left]), height(this[_0.right])) + 1;
      };
      BinaryTreeExtension_Height.prototype[_.updateAncestralHeight] = function (this) {
        let pointer: BinaryTreeExtension_Height<TValue> | null = this;
        while (pointer) {
          pointer[_.updateHeight]();
          pointer = pointer[_0.parent];
        }
      };
      return BinaryTreeExtension_Height;
    })
  )
);
let BinaryTreeExtension_Height = (function (): BinaryTreeExtension_Height.Constructor & BinaryTreeExtension_Height.Static {
  let BinaryTreeExtension_Height: BinaryTreeExtension_Height.Constructor;
  BinaryTreeExtension_Height = <TValue>() => (function () {
    let BinaryTreeExtension_Height: C.Class<BinaryTreeExtension_Height<TValue>> & C.Class<{}, [value: TValue]>;
    let BinaryTreeBase = BinaryTree.Base<TValue>();
    BinaryTreeBase.prototype.newBinaryTree = value => new (BinaryTreeExtension_Height_Alias<typeof value>())(value);
    BinaryTreeExtension_Height = (
      C.mix(BinaryTreeBase)
      .with(
        NAryTreeMixin, BinaryTreeMixin<TValue>(), 
        FluentMixin,
      )
      .with(
        BinaryTreeExtension_Height_Mixin<TValue>(), 
      )
      .Class()
    );
    return BinaryTreeExtension_Height;
  })();
  let height: BinaryTreeExtension_Height.Static['height'];
  height = tree => tree ? tree[_.height] : -1;
  return P.Object.assign(BinaryTreeExtension_Height, {
    height,
  });
})();
let BinaryTreeExtension_Height_Alias = BinaryTreeExtension_Height;
let max = C.StrictWeakOrdering.max<T.Int>((a, b) => a < b);

export {BinaryTreeExtension_Height, BinaryTreeExtension_Height_Mixin, BinaryTreeExtension_Height_Symbols}