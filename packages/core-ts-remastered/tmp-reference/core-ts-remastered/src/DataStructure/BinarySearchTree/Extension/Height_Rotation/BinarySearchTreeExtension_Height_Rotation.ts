import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Fluent, FluentMixin, FluentSymbols} from 'lib/DataStructure/Fluent'
import {NAryTree, NAryTreeMixin, NAryTreeSymbols} from 'lib/DataStructure/NAryTree'
import {BinaryTree, BinaryTreeMixin, BinaryTreeSymbols} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {BinaryTreeExtension_Height, BinaryTreeExtension_Height_Mixin, BinaryTreeExtension_Height_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Height/BinaryTreeExtension_Height'
import {BinaryTreeExtension_Rotation, BinaryTreeExtension_Rotation_Mixin, BinaryTreeExtension_Rotation_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Rotation/BinaryTreeExtension_Rotation'
import {BinarySearchTree, BinarySearchTreeMixin, BinarySearchTreeSymbols} from 'lib/DataStructure/BinarySearchTree/BinarySearchTree'
import {BinaryTreeExtension_Height_Rotation, BinaryTreeExtension_Height_Rotation_Mixin, BinaryTreeExtension_Height_Rotation_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation/BinaryTreeExtension_Height_Rotation'
import {VectorES6 as Vector} from 'lib/DataStructure/Vector'

interface BinarySearchTreeExtension_Height_Rotation_Symbols {
  readonly BinarySearchTreeExtension_Height_Rotation: unique symbol;
  readonly TValue: unique symbol;
}
const BinarySearchTreeExtension_Height_Rotation_Symbols = {
  BinarySearchTreeExtension_Height_Rotation: Symbol('BinarySearchTreeExtension_Height_Rotation<TValue>'),
  TValue: Symbol('TValue')
} as BinarySearchTreeExtension_Height_Rotation_Symbols;
let _ = BinarySearchTreeExtension_Height_Rotation_Symbols;
let _0 = BinarySearchTreeSymbols;
let _1 = BinaryTreeExtension_Height_Rotation_Symbols;
let _2 = BinaryTreeExtension_Height_Symbols;
let _3 = BinaryTreeExtension_Rotation_Symbols;
let _4 = BinaryTreeSymbols;

declare namespace BinarySearchTreeExtension_Height_Rotation {
  interface Class<TValue> 
  extends
  BinarySearchTree.Class<TValue>,
  BinaryTreeExtension_Height_Rotation.Class<TValue> {
    [_.BinarySearchTreeExtension_Height_Rotation]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TBinarySearchTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>>
  extends
  BinarySearchTreeExtension_Height_Rotation.Class<TValue>,
  BinarySearchTree.Template<TValue, TBinarySearchTree>,
  BinaryTreeExtension_Height_Rotation.Template<TValue, TBinarySearchTree> {
    BinarySearchTreeExtension_Height_Rotation: <TName extends keyof (typeof _)>(this: TBinarySearchTree, name: TName) => Template<TValue, TBinarySearchTree>[(typeof _)[TName]];
    
  }
  type Constructor = <TValue = T.Any>() => C.Class<BinarySearchTreeExtension_Height_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
  interface Static {
  }
  namespace Base {
    interface Template0<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    BinarySearchTree.Template<TValue, TBinaryTree>, BinarySearchTree.Base.Template<TValue, TBinaryTree> {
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
interface BinarySearchTreeExtension_Height_Rotation<TValue = T.Any>
extends
BinarySearchTreeExtension_Height_Rotation.Template<TValue, BinarySearchTreeExtension_Height_Rotation<TValue>>, BinarySearchTreeExtension_Height_Rotation.Base.Template<TValue, BinarySearchTreeExtension_Height_Rotation<TValue>>,
Fluent.Template<BinarySearchTreeExtension_Height_Rotation<TValue>>, Fluent.Base.Template<BinarySearchTreeExtension_Height_Rotation<TValue>> {
}
let BinarySearchTreeExtension_Height_Rotation_Mixin = <TValue>() => new C.Mixin<
  C.Class<BinarySearchTreeExtension_Height_Rotation<TValue>>, 
  C.Class<BinarySearchTreeExtension_Height_Rotation.Base0<TValue>> |
  C.Class<BinarySearchTreeExtension_Height_Rotation.Base1<TValue>>
>((SuperClass, enhanceThis) => {
  let BinarySearchTreeExtension_Height_Rotation = new C.Class<BinarySearchTreeExtension_Height_Rotation<TValue>>(
    function (this) {
      this[_.BinarySearchTreeExtension_Height_Rotation] = true;
      this[_.TValue] = U.placeholder();
    }
  );
  return BinarySearchTreeExtension_Height_Rotation;
});
let BinarySearchTreeExtension_Height_Rotation = (function (): BinarySearchTreeExtension_Height_Rotation.Constructor & BinarySearchTreeExtension_Height_Rotation.Static {
  let BinarySearchTreeExtension_Height_Rotation: BinarySearchTreeExtension_Height_Rotation.Constructor;
  BinarySearchTreeExtension_Height_Rotation = <TValue>() => (function () {
    let BinarySearchTreeExtension_Height_Rotation: C.Class<BinarySearchTreeExtension_Height_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
    let BinaryTreeBase = BinaryTree.Base<TValue>();
    BinaryTreeBase.prototype.newBinaryTree = value => new (BinarySearchTreeExtension_Height_Rotation_Alias<typeof value>())(value);
    BinarySearchTreeExtension_Height_Rotation = (
      C.mix(BinaryTreeBase)
      .with(
        NAryTreeMixin, BinaryTreeMixin<TValue>(), 
        FluentMixin,
      )
      .with(
        BinaryTreeExtension_Height_Mixin<TValue>(), BinaryTreeExtension_Rotation_Mixin<TValue>(), BinarySearchTreeMixin<TValue>(),
      )
      .with(
        BinaryTreeExtension_Height_Rotation_Mixin<TValue>()
      )
      .with(
        BinarySearchTreeExtension_Height_Rotation_Mixin<TValue>()
      )
      .Class()
    );
    return BinarySearchTreeExtension_Height_Rotation;
  })();
  return P.Object.assign(BinarySearchTreeExtension_Height_Rotation, {

  });
})();
let BinarySearchTreeExtension_Height_Rotation_Alias = BinarySearchTreeExtension_Height_Rotation;

export {BinarySearchTreeExtension_Height_Rotation, BinarySearchTreeExtension_Height_Rotation_Mixin, BinarySearchTreeExtension_Height_Rotation_Symbols}