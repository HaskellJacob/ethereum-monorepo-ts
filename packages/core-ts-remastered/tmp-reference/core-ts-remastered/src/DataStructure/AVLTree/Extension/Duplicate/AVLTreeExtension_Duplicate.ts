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
import {BinarySearchTreeExtension_Height_Rotation, BinarySearchTreeExtension_Height_Rotation_Mixin, BinarySearchTreeExtension_Height_Rotation_Symbols} from 'lib/DataStructure/BinarySearchTree/Extension/Height_Rotation/BinarySearchTreeExtension_Height_Rotation'
import {AVLTree, AVLTreeMixin, AVLTreeSymbols} from 'lib/DataStructure/AVLTree/AVLTree'
import {BinaryTreeExtension_Duplicate, BinaryTreeExtension_Duplicate_Mixin, BinaryTreeExtension_Duplicate_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Duplicate/BinaryTreeExtension_Duplicate'
import {BinaryTreeExtension_Duplicate_Height_Rotation, BinaryTreeExtension_Duplicate_Height_Rotation_Mixin, BinaryTreeExtension_Duplicate_Height_Rotation_Symbols} from 'lib/DataStructure/BinaryTree/Extension/Duplicate_Height_Rotation/BinaryTreeExtension_Duplicate_Height_Rotation'

interface AVLTreeExtension_Duplicate_Symbols {
  readonly AVLTreeExtension_Duplicate: unique symbol;
  readonly TValue: unique symbol;
}
const AVLTreeExtension_Duplicate_Symbols = {
  AVLTreeExtension_Duplicate: Symbol('AVLTreeExtension_Duplicate<TValue>'),
  TValue: Symbol('TValue'),
} as AVLTreeExtension_Duplicate_Symbols;
let _ = AVLTreeExtension_Duplicate_Symbols;
let _0 = AVLTreeSymbols;
let _1 = BinarySearchTreeExtension_Height_Rotation_Symbols;
let _2 = BinarySearchTreeSymbols;
let _3 = BinaryTreeExtension_Height_Rotation_Symbols;
let _4 = BinaryTreeExtension_Height_Symbols;
let _5 = BinaryTreeExtension_Rotation_Symbols;
let _6 = BinaryTreeExtension_Duplicate_Symbols;
let _7 = BinaryTreeExtension_Duplicate_Height_Rotation_Symbols;
let _8 = BinaryTreeSymbols;

declare namespace AVLTreeExtension_Duplicate {
  interface Class<TValue>
  extends 
  AVLTree.Class<TValue>,
  BinaryTreeExtension_Duplicate_Height_Rotation.Class<TValue> {
    [_.AVLTreeExtension_Duplicate]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TAVLTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>>
  extends
  AVLTreeExtension_Duplicate.Class<TValue>,
  AVLTree.Template<TValue, TAVLTree>,
  BinaryTreeExtension_Duplicate_Height_Rotation.Template<TValue, TAVLTree> {
    AVLTreeExtension_Duplicate: <TName extends keyof (typeof _)>(this: TAVLTree, name: TName) => Template<TValue, TAVLTree>[(typeof _)[TName]];
  }
  type Constructor = <TValue = T.Any>() => C.Class<AVLTreeExtension_Duplicate<TValue>> & C.Class<{}, [value: TValue]>;
  interface Static {
  }
  namespace Base {
    interface Template0<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    AVLTree.Template<TValue, TBinaryTree>, AVLTree.Base.Template<TValue, TBinaryTree> {
    }
    interface Template1<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    BinaryTreeExtension_Duplicate_Height_Rotation.Template<TValue, TBinaryTree>, BinaryTreeExtension_Duplicate_Height_Rotation.Base.Template<TValue, TBinaryTree> {
    }
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>>
    extends
    Template0<TValue, TBinaryTree>,
    Template1<TValue, TBinaryTree> {}
  }
  interface Base0<TValue> extends Base.Template0<TValue> {}
  interface Base1<TValue> extends Base.Template1<TValue> {}
}
interface AVLTreeExtension_Duplicate<TValue> 
extends
AVLTreeExtension_Duplicate.Template<TValue, AVLTreeExtension_Duplicate<TValue>>, AVLTreeExtension_Duplicate.Base.Template<TValue, AVLTreeExtension_Duplicate<TValue>>,
Fluent.Template<AVLTreeExtension_Duplicate<TValue>>, Fluent.Base.Template<AVLTreeExtension_Duplicate<TValue>> {
}

let AVLTreeExtension_Duplicate_Mixin = <TValue>() => new C.Mixin<
  C.Class<AVLTreeExtension_Duplicate<TValue>>, 
  C.Class<AVLTreeExtension_Duplicate.Base0<TValue>> |
  C.Class<AVLTreeExtension_Duplicate.Base1<TValue>>
>((SuperClass, enhanceThis) => (
  U.apply(P.Tuple())
  (([]) => {
    let AVLTreeExtension_Duplicate = new C.Class<AVLTreeExtension_Duplicate<TValue>>(
      function (this) {
        this[_.AVLTreeExtension_Duplicate] = true;
        this[_.TValue] = U.placeholder();
      }
    );
    return AVLTreeExtension_Duplicate;
  })
));
let AVLTreeExtension_Duplicate = (function (): AVLTreeExtension_Duplicate.Constructor & AVLTreeExtension_Duplicate.Static {
  let AVLTreeExtension_Duplicate: AVLTreeExtension_Duplicate.Constructor;
  AVLTreeExtension_Duplicate = <TValue>() => (function () {
    let AVLTreeExtension_Duplicate: C.Class<AVLTreeExtension_Duplicate<TValue>> & C.Class<{}, [value: TValue]>;
    let BinaryTreeBase = BinaryTree.Base<TValue>();
    BinaryTreeBase.prototype.newBinaryTree = value => new (AVLTreeExtension_Duplicate_Alias<typeof value>())(value);
    AVLTreeExtension_Duplicate = (
      C.mix(BinaryTreeBase)
      .with(
        NAryTreeMixin, BinaryTreeMixin<TValue>(), 
        FluentMixin,
      )
      .with(
        BinaryTreeExtension_Duplicate_Mixin<TValue>(), BinaryTreeExtension_Height_Mixin<TValue>(), BinaryTreeExtension_Rotation_Mixin<TValue>(), BinarySearchTreeMixin<TValue>(),
      )
      .with(
        BinaryTreeExtension_Height_Rotation_Mixin<TValue>()
      )
      .with(
        BinarySearchTreeExtension_Height_Rotation_Mixin<TValue>()
      )
      .with(
        AVLTreeMixin<TValue>(), BinaryTreeExtension_Duplicate_Height_Rotation_Mixin<TValue>()
      )
      .with(
        AVLTreeExtension_Duplicate_Mixin<TValue>()
      )
      .Class()
    );
    return AVLTreeExtension_Duplicate;
  })();
  return P.Object.assign(AVLTreeExtension_Duplicate, {

  });
})();
let AVLTreeExtension_Duplicate_Alias = AVLTreeExtension_Duplicate;

export {AVLTreeExtension_Duplicate, AVLTreeExtension_Duplicate_Mixin, AVLTreeExtension_Duplicate_Symbols}