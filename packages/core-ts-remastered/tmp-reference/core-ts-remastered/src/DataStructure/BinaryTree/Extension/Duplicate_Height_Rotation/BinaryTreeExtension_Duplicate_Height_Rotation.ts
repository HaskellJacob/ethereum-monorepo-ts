import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Fluent, FluentMixin, FluentSymbols} from 'lib/DataStructure/Fluent'
import {NAryTree, NAryTreeMixin, NAryTreeSymbols} from 'lib/DataStructure/NAryTree'
import {BinaryTree, BinaryTreeMixin, BinaryTreeSymbols} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {BinaryTreeExtension_Duplicate, BinaryTreeExtension_Duplicate_Mixin, BinaryTreeExtension_Duplicate_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Duplicate/BinaryTreeExtension_Duplicate'
import {BinaryTreeExtension_Height_Rotation, BinaryTreeExtension_Height_Rotation_Mixin, BinaryTreeExtension_Height_Rotation_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation/BinaryTreeExtension_Height_Rotation'
import {BinaryTreeExtension_Height, BinaryTreeExtension_Height_Mixin, BinaryTreeExtension_Height_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Height/BinaryTreeExtension_Height'
import {BinaryTreeExtension_Rotation, BinaryTreeExtension_Rotation_Mixin, BinaryTreeExtension_Rotation_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Rotation/BinaryTreeExtension_Rotation'

interface BinaryTreeExtension_Duplicate_Height_Rotation_Symbols {
  readonly BinaryTreeExtension_Duplicate_Height_Rotation: unique symbol;
  readonly TValue: unique symbol;
}
const BinaryTreeExtension_Duplicate_Height_Rotation_Symbols = {
  BinaryTreeExtension_Duplicate_Height_Rotation: Symbol('BinaryTreeExtension_Duplicate_Height_Rotation<TValue>'),
  TValue: Symbol('TValue'),
} as BinaryTreeExtension_Duplicate_Height_Rotation_Symbols;
let _ = BinaryTreeExtension_Duplicate_Height_Rotation_Symbols;
let _0 = BinaryTreeExtension_Duplicate_Symbols;
let _1 = BinaryTreeExtension_Height_Rotation_Symbols;
let _2 = BinaryTreeSymbols;
let _3 = BinaryTreeExtension_Height_Symbols

declare namespace BinaryTreeExtension_Duplicate_Height_Rotation {
  interface Class<TValue> 
  extends 
  BinaryTreeExtension_Duplicate.Class<TValue>,
  BinaryTreeExtension_Height_Rotation.Class<TValue> {
    [_.BinaryTreeExtension_Duplicate_Height_Rotation]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TBinaryTreeExtension extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> 
  extends 
  BinaryTreeExtension_Duplicate_Height_Rotation.Class<TValue>,
  BinaryTreeExtension_Duplicate.Template<TValue, TBinaryTreeExtension>,
  BinaryTreeExtension_Height_Rotation.Template<TValue, TBinaryTreeExtension> {
    
  }
  type Constructor = <TValue = T.Any>() => C.Class<BinaryTreeExtension_Duplicate_Height_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
  interface Static {
  }
  namespace Base {
    interface Template0<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    BinaryTreeExtension_Duplicate.Template<TValue, TBinaryTree>, BinaryTreeExtension_Duplicate.Base.Template<TValue, TBinaryTree> {
    }
    interface Template1<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    BinaryTreeExtension_Height_Rotation.Template<TValue, TBinaryTree>, BinaryTreeExtension_Height_Rotation.Base.Template<TValue, TBinaryTree> {
    }
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    Template0<TValue, TBinaryTree>,
    Template1<TValue, TBinaryTree> {}
  }
  interface Base0<TValue> extends Base.Template0<TValue> {}
  interface Base1<TValue> extends Base.Template1<TValue> {}
}
interface BinaryTreeExtension_Duplicate_Height_Rotation<TValue = T.Any>
  extends 
  BinaryTreeExtension_Duplicate_Height_Rotation.Template<TValue, BinaryTreeExtension_Duplicate_Height_Rotation<TValue>>, BinaryTreeExtension_Duplicate_Height_Rotation.Base.Template<TValue, BinaryTreeExtension_Duplicate_Height_Rotation<TValue>>,
  Fluent.Template<BinaryTreeExtension_Duplicate_Height_Rotation<TValue>>, Fluent.Base.Template<BinaryTreeExtension_Duplicate_Height_Rotation<TValue>> {
}
let BinaryTreeExtension_Duplicate_Height_Rotation_Mixin = <TValue>() => new C.Mixin<
  C.Class<BinaryTreeExtension_Duplicate_Height_Rotation<TValue>>,
  C.Class<BinaryTreeExtension_Duplicate_Height_Rotation.Base0<TValue>> |
  C.Class<BinaryTreeExtension_Duplicate_Height_Rotation.Base1<TValue>>
>((SuperClass, enhanceThis) => (
  U.apply(P.Tuple(
    BinaryTree<TValue>(), BinaryTreeExtension_Duplicate<TValue>(), BinaryTreeExtension_Height_Rotation<TValue>()
  ))
  (([
    BinaryTree, BinaryTreeExtension_Duplicate, BinaryTreeExtension_Height_Rotation,
  ]) => {
    let BinaryTreeExtension_Duplicate_Height_Rotation = new C.Class<BinaryTreeExtension_Duplicate_Height_Rotation<TValue>>(
      function (this) {
        this[_.BinaryTreeExtension_Duplicate_Height_Rotation] = true;
        this[_.TValue] = U.placeholder();
      }
    );
    BinaryTreeExtension_Duplicate_Height_Rotation.prototype.toLabel = function (this) {
      if (this.isNull()) {
        return 'null';
      }
      return `[${this[_0.values].map(value => `'${value}'`)}]-${this[_3.height]}`;
    };
    return BinaryTreeExtension_Duplicate_Height_Rotation;
  })
));
let BinaryTreeExtension_Duplicate_Height_Rotation = (function (): BinaryTreeExtension_Duplicate_Height_Rotation.Constructor & BinaryTreeExtension_Duplicate_Height_Rotation.Static {
  let BinaryTreeExtension_Duplicate_Height_Rotation: BinaryTreeExtension_Duplicate_Height_Rotation.Constructor;
  BinaryTreeExtension_Duplicate_Height_Rotation = <TValue>() => (function () {
    let BinaryTreeExtension_Duplicate_Height_Rotation: C.Class<BinaryTreeExtension_Duplicate_Height_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
    let BinaryTreeBase = BinaryTree.Base<TValue>();
    BinaryTreeBase.prototype.newBinaryTree = value => new (BinaryTreeExtension_Duplicate_Height_Rotation_Alias<typeof value>())(value);
    BinaryTreeExtension_Duplicate_Height_Rotation = (
      C.mix(BinaryTreeBase)
      .with(
        NAryTreeMixin, BinaryTreeMixin<TValue>(), 
        FluentMixin,
      )
      .with(
        BinaryTreeExtension_Duplicate_Mixin<TValue>(), BinaryTreeExtension_Height_Mixin<TValue>(), BinaryTreeExtension_Rotation_Mixin<TValue>(),
      )
      .with(
        BinaryTreeExtension_Height_Rotation_Mixin<TValue>(), 
      )
      .with(
        BinaryTreeExtension_Duplicate_Height_Rotation_Mixin<TValue>(), 
      )
      .Class()
    );
    return BinaryTreeExtension_Duplicate_Height_Rotation;
  })();
  return P.Object.assign(BinaryTreeExtension_Duplicate_Height_Rotation, {
  });
})();
let BinaryTreeExtension_Duplicate_Height_Rotation_Alias = BinaryTreeExtension_Duplicate_Height_Rotation;
let max = C.StrictWeakOrdering.max<T.Int>((a, b) => a < b);

export {BinaryTreeExtension_Duplicate_Height_Rotation, BinaryTreeExtension_Duplicate_Height_Rotation_Mixin, BinaryTreeExtension_Duplicate_Height_Rotation_Symbols}