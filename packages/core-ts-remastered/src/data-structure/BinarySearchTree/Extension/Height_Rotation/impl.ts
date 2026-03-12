import * as T from 'lib/type'
import * as $ from 'lib/$'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {BinaryTree, BinaryTreeMixin} from 'lib/data-structure/BinaryTree/impl'
import {BinaryTreeExtension_Height, BinaryTreeExtension_Height_Mixin} from 'lib/data-structure/BinaryTree/Extension/Height/impl'
import {BinaryTreeExtension_Rotation, BinaryTreeExtension_Rotation_Mixin} from 'lib/data-structure/BinaryTree/Extension/Rotation/impl'
import {BinaryTreeExtension_Height_Rotation, BinaryTreeExtension_Height_Rotation_Mixin, BinaryTreeExtension_Height_Rotation_MixinPlus} from 'lib/data-structure/BinaryTree/Extension/Height_Rotation/impl'
import {BinarySearchTree, BinarySearchTreeMixin} from 'lib/data-structure/BinarySearchTree/impl'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface BinarySearchTreeExtensionInternalKeys {
  readonly BinarySearchTreeExtension_Height_Rotation: unique symbol;
}
const BinarySearchTreeExtensionInternalKeys = {
  BinarySearchTreeExtension_Height_Rotation: Symbol(),
} as BinarySearchTreeExtensionInternalKeys;
let _ = BinarySearchTreeExtensionInternalKeys;

declare namespace BinarySearchTreeExtension {
  type HKT<BinarySearchTree extends NAryTree.Kind, T0> = NAryTree.HKT<BinarySearchTree, T0>;

  interface Template<
    BinarySearchTree extends NAryTree.Kind,
    T0
  > extends
  BinarySearchTreeExtension.Template.Super<BinarySearchTree, T0>,
  BinarySearchTreeExtension.Template.Mixin<BinarySearchTree, T0> {}

  namespace Template {
    interface Mixin<
      BinarySearchTree extends NAryTree.Kind,
      T0
    > {
      [_.BinarySearchTreeExtension_Height_Rotation]: true;
      BinarySearchTreeExtension_Height_Rotation: (
        CallMethod<
          <TKey extends keyof Mixin<BinarySearchTree, T0>>(key: TKey) => Mixin<BinarySearchTree, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<BinarySearchTree, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<BinarySearchTree, T0>}
      );
      newNAryTree: (value: T0) => HKT<BinarySearchTree, T0>;
      clone: () => HKT<BinarySearchTree, T0>;
    }

    interface Super<
      BinarySearchTree extends NAryTree.Kind,
      T0
    > extends
    BinarySearchTree.Template<BinarySearchTree, T0>,
    BinaryTreeExtension_Height_Rotation.Template<BinarySearchTree, T0> {}

    interface MixinPlus<
      BinarySearchTree extends NAryTree.Kind,
      T0
    > extends
    BinaryTreeExtension_Height_Rotation.Template.MixinPlus<BinarySearchTree, T0>,
    BinarySearchTree.Template.Mixin<BinarySearchTree, T0>,
    BinarySearchTreeExtension.Template.Mixin<BinarySearchTree, T0> {}
  }

  namespace HKT {
    interface Static<
      BinarySearchTree extends NAryTree.Kind,
      T0 = T.Any
    > {
      static: HKT.Static<BinarySearchTree, T0>;
      ES6: HKT.Static<BinarySearchTree, T0> & {
        new <T0>(value: T0): HKT<BinarySearchTree, T0>;
        <T0>(value: T0): void;
      };
      clone: () => Static<BinarySearchTree, T0>['ES6'];
      is: (target: T.Any) => target is HKT<BinarySearchTree, T.Any>;
      hof: BinarySearchTreeExtension.HigherOrderFunctions;
    }
    interface Constructor<
      BinarySearchTree extends NAryTree.Kind
    > extends HKT.Static<BinarySearchTree> {
      <T0>(): 
      $.Class<HKT<BinarySearchTree, T0>, [value: T0]> &
      HKT.Static<BinarySearchTree, T0>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'BinarySearchTreeExtension_Height_Rotation'> {}
  interface Constructor extends HKT.Constructor<'BinarySearchTreeExtension_Height_Rotation'> {}
  interface Class extends Constructor {}
}

let BinarySearchTreeExtensionMixin = (
  <BinarySearchTree extends NAryTree.Kind, T0>() =>
  new $.Mixin<BinarySearchTreeExtension.Template.Mixin<BinarySearchTree, T0>, BinarySearchTreeExtension.Template.Super<BinarySearchTree, T0>>(
    new $.Class(function (this) {
      this[_.BinarySearchTreeExtension_Height_Rotation] = true;
    }),
    BinarySearchTreeExtension => {
      BinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation = callMethod(BinarySearchTreeExtension, _) as typeof BinarySearchTreeExtension['prototype']['BinarySearchTreeExtension_Height_Rotation'];

      let Static = BinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation.static;
      Static = BinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<BinarySearchTree, T.Any> => 
        target !== undefined && target !== null && target[_.BinarySearchTreeExtension_Height_Rotation] === true
      );

      BinarySearchTreeExtension.prototype.new = function (this: BinarySearchTreeExtension<T0>, value) {
        return newNAryTree(this, value) as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTreeExtension.prototype.newNAryTree = function (this: BinarySearchTreeExtension<T0>, value) {
        return this.BinarySearchTree()('newNAryTree')(value) as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTreeExtension.prototype.clone = function (this: BinarySearchTreeExtension<T0>) {
        return this.BinarySearchTree()('clone')() as HKT<BinarySearchTree, T0>;
      };
      return BinarySearchTreeExtension;
    }
  )
);

let BinarySearchTreeExtensionMixinPlus = (
  <BinarySearchTree extends NAryTree.Kind, T0>():
  $.Mixin<BinarySearchTreeExtension.Template.MixinPlus<BinarySearchTree, T0>, NAryTree.Template.Super<BinarySearchTree, T0>> =>
  $.applyL($.Mixin.identity<NAryTree.Template.Super<BinarySearchTree, T0>>())
  ($.applyR(_ => $.Mixin.compose(BinaryTreeExtension_Height_Rotation_MixinPlus<BinarySearchTree, T0>())(_)))
  ($.applyR(_ => $.Mixin.compose(BinarySearchTreeMixin<BinarySearchTree, T0>())(_)))
  ($.applyR(_ => $.Mixin.compose(BinarySearchTreeExtensionMixin<BinarySearchTree, T0>())(_)))
  (_ => _)
);

let BinarySearchTreeExtension = (function (): BinarySearchTreeExtension.Class {
  let BinarySearchTreeExtension: BinarySearchTreeExtension.Class;
  BinarySearchTreeExtension = (
    <T0>() => {
      type BinarySearchTree = 'BinarySearchTreeExtension_Height_Rotation';
      let BinarySearchTreeExtension:
        $.Class<HKT<BinarySearchTree, T0>, [value: T0]> &
        HKT.Static<BinarySearchTree> & 
        {hof: BinarySearchTreeExtension.HigherOrderFunctions};
      BinarySearchTreeExtension = (function (): $.Class<HKT<BinarySearchTree, T0>, [value: T0]> {
        return 0 ||
        $.applyL(NAryTree.Super<BinarySearchTree, T0>())
        ($.applyR(_ => BinarySearchTreeExtensionMixinPlus<BinarySearchTree, T0>()(_)))
        (_ => _);
        return 0 ||
        $.applyL(NAryTree.Super<BinarySearchTree, T0>())
        ($.applyR(_ => NAryTreeMixin<BinarySearchTree, T0>()(_)))
        ($.applyR(_ => BinaryTreeMixin<BinarySearchTree, T0>()(_)))
        ($.applyR(_ => 
          $.applyL(_)
          ($.applyR(_ => BinaryTreeExtension_Height_Mixin<BinarySearchTree, T0>()(_)))
          ($.applyR(_ => BinaryTreeExtension_Rotation_Mixin<BinarySearchTree, T0>()(_)))
          ($.applyR(_ => BinaryTreeExtension_Height_Rotation_Mixin<BinarySearchTree, T0>()(_)))
          (_ => _)
        ))
        ($.applyR(_ => BinarySearchTreeMixin<BinarySearchTree, T0>()(_)))
        ($.applyR(_ => BinarySearchTreeExtensionMixin<BinarySearchTree, T0>()(_)))
        (_ => _);
      })() as typeof BinarySearchTreeExtension;
      let cloneBinarySearchTreeExtension = () => BinarySearchTreeExtensionThunk<T0>();
      cloneBinarySearchTreeExtension = () => {
        let NextBinarySearchTreeExtension = BinarySearchTreeExtensionThunk<T0>();
        let callMethod = NextBinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation;
        $.Class.clone(BinarySearchTreeExtension, NextBinarySearchTreeExtension);
        NextBinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation = callMethod;
        return NextBinarySearchTreeExtension;
      };
      BinarySearchTreeExtension.static = BinarySearchTreeExtension.prototype.BinarySearchTreeExtension_Height_Rotation.static;
      BinarySearchTreeExtension.static.static = BinarySearchTreeExtension.static;
      BinarySearchTreeExtension.static.ES6 = BinarySearchTreeExtension as typeof BinarySearchTreeExtension['ES6'];
      BinarySearchTreeExtension.static.clone = cloneBinarySearchTreeExtension as typeof BinarySearchTreeExtension['clone'];
      BinarySearchTreeExtension.static.hof = {};
      $.initializeProperties(BinarySearchTreeExtension.static, BinarySearchTreeExtension);
      return BinarySearchTreeExtension;
    }
  ) as BinarySearchTreeExtension.Constructor as BinarySearchTreeExtension.Class;
  let BinarySearchTreeExtensionThunk = BinarySearchTreeExtension;
  
  let Static = BinarySearchTreeExtension().static;
  $.initializeProperties(Static, BinarySearchTreeExtension, 'ES6', 'clone', 'is', 'hof');
  
  return BinarySearchTreeExtension;
})();

interface BinarySearchTreeExtension<
  T0
> extends
BinarySearchTreeExtension.Template<'BinarySearchTreeExtension_Height_Rotation', T0> {}

export {
  BinarySearchTreeExtension as BinarySearchTreeExtension_Height_Rotation,
  BinarySearchTreeExtensionMixin as BinarySearchTreeExtension_Height_Rotation_Mixin,
  BinarySearchTreeExtensionMixinPlus as BinarySearchTreeExtension_Height_Rotation_MixinPlus,
  BinarySearchTreeExtensionInternalKeys as BinarySearchTreeExtension_Height_Rotation_InternalKeys,
}
export default BinarySearchTreeExtension;

import HKT = BinarySearchTreeExtension.HKT;

let newNAryTree = (
  <T0>(thisArg: BinarySearchTreeExtension<T.Any>, value: T0):
  BinarySearchTreeExtension<T0> => 
  new (thisArg.constructor/* || BinarySearchTreeExtension<T0>()*/)(value)
);

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree {
    interface KindToHKT<T0> {
      'BinarySearchTreeExtension_Height_Rotation T0': BinarySearchTreeExtension<T0>;
      'BinarySearchTreeExtension_Height_Rotation': BinarySearchTreeExtension<T0>;
    }
  }
}