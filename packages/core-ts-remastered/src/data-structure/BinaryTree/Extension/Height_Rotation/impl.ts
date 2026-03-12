import * as T from 'lib/type'
import * as $ from 'lib/$'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {BinaryTree, BinaryTreeMixin, BinaryTreeMixinPlus} from 'lib/data-structure/BinaryTree/impl'
import {BinaryTreeExtension_Height, BinaryTreeExtension_Height_Mixin} from 'lib/data-structure/BinaryTree/Extension/Height/impl'
import {BinaryTreeExtension_Rotation, BinaryTreeExtension_Rotation_Mixin} from 'lib/data-structure/BinaryTree/Extension/Rotation/impl'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface BinaryTreeExtensionInternalKeys {
  readonly BinaryTreeExtension_Height_Rotation: unique symbol;
}
const BinaryTreeExtensionInternalKeys = {
  BinaryTreeExtension_Height_Rotation: Symbol(),
} as BinaryTreeExtensionInternalKeys;
let _ = BinaryTreeExtensionInternalKeys;

declare namespace BinaryTreeExtension {
  type HKT<BinaryTree extends NAryTree.Kind, T0> = NAryTree.HKT<BinaryTree, T0>;

  interface Template<
    BinaryTree extends NAryTree.Kind,
    T0
  > extends
  BinaryTreeExtension.Template.Super<BinaryTree, T0>,
  BinaryTreeExtension.Template.Mixin<BinaryTree, T0> {}

  namespace Template {
    interface Mixin<
      BinaryTree extends NAryTree.Kind,
      T0
    > {
      [_.BinaryTreeExtension_Height_Rotation]: true;
      BinaryTreeExtension_Height_Rotation: (
        CallMethod<
          <TKey extends keyof Mixin<BinaryTree, T0>>(key: TKey) => Mixin<BinaryTree, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<BinaryTree, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<BinaryTree, T0>}
      );
      newNAryTree: (value: T0) => HKT<BinaryTree, T0>;
      clone: () => HKT<BinaryTree, T0>;
    }

    interface Super<
      BinaryTree extends NAryTree.Kind,
      T0
    > extends
    BinaryTreeExtension_Height.Template<BinaryTree, T0>,
    BinaryTreeExtension_Rotation.Template<BinaryTree, T0> {}

    interface MixinPlus<
      BinaryTree extends NAryTree.Kind,
      T0
    > extends
    BinaryTree.Template.MixinPlus<BinaryTree, T0>,
    BinaryTreeExtension_Height.Template.Mixin<BinaryTree, T0>,
    BinaryTreeExtension_Rotation.Template.Mixin<BinaryTree, T0>,
    BinaryTreeExtension.Template.Mixin<BinaryTree, T0> {}
  }

  namespace HKT {
    interface Static<
      BinaryTree extends NAryTree.Kind,
      T0 = T.Any
    > {
      static: HKT.Static<BinaryTree, T0>;
      ES6: HKT.Static<BinaryTree, T0> & {
        new <T0>(value: T0): HKT<BinaryTree, T0>;
        <T0>(value: T0): void;
      };
      clone: () => Static<BinaryTree, T0>['ES6'];
      is: (target: T.Any) => target is HKT<BinaryTree, T.Any>;
      hof: BinaryTreeExtension.HigherOrderFunctions;
    }
    interface Constructor<
      BinaryTree extends NAryTree.Kind
    > extends HKT.Static<BinaryTree> {
      <T0>(): 
      $.Class<HKT<BinaryTree, T0>, [value: T0]> &
      HKT.Static<BinaryTree, T0>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'BinaryTreeExtension_Height_Rotation'> {}
  interface Constructor extends HKT.Constructor<'BinaryTreeExtension_Height_Rotation'> {}
  interface Class extends Constructor {}
}

let BinaryTreeExtensionMixin = (
  <BinaryTree extends NAryTree.Kind, T0>() =>
  new $.Mixin<BinaryTreeExtension.Template.Mixin<BinaryTree, T0>, BinaryTreeExtension.Template.Super<BinaryTree, T0>>(
    new $.Class(function (this) {
      this[_.BinaryTreeExtension_Height_Rotation] = true;
    }),
    BinaryTreeExtension => {
      BinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation = callMethod(BinaryTreeExtension, _) as typeof BinaryTreeExtension['prototype']['BinaryTreeExtension_Height_Rotation'];

      let Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation.static;
      Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<BinaryTree, T.Any> => 
        target !== undefined && target !== null && target[_.BinaryTreeExtension_Height_Rotation] === true
      );

      let height = BinaryTreeExtension_Height.height as BinaryTreeExtension_Height.HKT.Static<'BinaryTreeExtension_Height_Rotation', T0>['height'];

      BinaryTreeExtension.prototype.new = function (this: BinaryTreeExtension<T0>, value) {
        return newNAryTree(this, value) as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype.newNAryTree = function (this: BinaryTreeExtension<T0>, value) {
        return this.BinaryTree()('newNAryTree')(value) as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype.clone = function (this: BinaryTreeExtension<T0>) {
        return this.BinaryTree()('clone')() as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype.rotateRight = function (this: BinaryTreeExtension<T0>) {
        let [x, y, p] = this.BinaryTreeExtension_Rotation('_')('rotateRight')();
        x.BinaryTreeExtension_Height('_')('updateHeight')();
        y.BinaryTreeExtension_Height('_')('updateHeight')();
        if (p && height(p) ^ (max(height(p.BinaryTree('_')('left')), height(p.BinaryTree('_')('right'))) + 1)) {
          p.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
        }
        return y as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype.rotateLeft = function (this: BinaryTreeExtension<T0>) {
        let [x, y, p] = this.BinaryTreeExtension_Rotation('_')('rotateLeft')();
        x.BinaryTreeExtension_Height('_')('updateHeight')();
        y.BinaryTreeExtension_Height('_')('updateHeight')();
        if (p && height(p) ^ (max(height(p.BinaryTree('_')('left')), height(p.BinaryTree('_')('right'))) + 1)) {
          p.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
        }
        return y as HKT<BinaryTree, T0>;
      };
      return BinaryTreeExtension;
    }
  )
);

let BinaryTreeExtensionMixinPlus = (
  <BinaryTree extends NAryTree.Kind, T0>():
  $.Mixin<BinaryTreeExtension.Template.MixinPlus<BinaryTree, T0>, NAryTree.Template.Super<BinaryTree, T0>> =>
  $.applyL($.Mixin.identity<NAryTree.Template.Super<BinaryTree, T0>>())
  ($.applyR(_ => $.Mixin.compose(BinaryTreeMixinPlus<BinaryTree, T0>())(_)))
  ($.applyR(_ => $.Mixin.compose(BinaryTreeExtension_Height_Mixin<BinaryTree, T0>())(_)))
  ($.applyR(_ => $.Mixin.compose(BinaryTreeExtension_Rotation_Mixin<BinaryTree, T0>())(_)))
  ($.applyR(_ => $.Mixin.compose(BinaryTreeExtensionMixin<BinaryTree, T0>())(_)))
  (_ => _)
);

let BinaryTreeExtension = (function (): BinaryTreeExtension.Class {
  let BinaryTreeExtension: BinaryTreeExtension.Class;
  BinaryTreeExtension = (
    <T0>() => {
      type BinaryTree = 'BinaryTreeExtension_Height_Rotation';
      let BinaryTreeExtension:
        $.Class<HKT<BinaryTree, T0>, [value: T0]> &
        HKT.Static<BinaryTree> & 
        {hof: BinaryTreeExtension.HigherOrderFunctions};
      BinaryTreeExtension = (function (): $.Class<HKT<BinaryTree, T0>, [value: T0]> {
        return 0 ||
        $.applyL(NAryTree.Super<BinaryTree, T0>())
        ($.applyR(_ => BinaryTreeExtensionMixinPlus<BinaryTree, T0>()(_)))
        (_ => _);
        return 0 ||
        $.applyL(NAryTree.Super<BinaryTree, T0>())
        ($.applyR(_ => NAryTreeMixin<BinaryTree, T0>()(_)))
        ($.applyR(_ => BinaryTreeMixin<BinaryTree, T0>()(_)))
        ($.applyR(_ => BinaryTreeExtension_Height_Mixin<BinaryTree, T0>()(_)))
        ($.applyR(_ => BinaryTreeExtension_Rotation_Mixin<BinaryTree, T0>()(_)))
        ($.applyR(_ => BinaryTreeExtensionMixin<BinaryTree, T0>()(_)))
        (_ => _);
      })() as typeof BinaryTreeExtension;
      let cloneBinaryTreeExtension = () => BinaryTreeExtensionThunk<T0>();
      cloneBinaryTreeExtension = () => {
        let NextBinaryTreeExtension = BinaryTreeExtensionThunk<T0>();
        let callMethod = NextBinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation;
        $.Class.clone(BinaryTreeExtension, NextBinaryTreeExtension);
        NextBinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation = callMethod;
        return NextBinaryTreeExtension;
      };
      BinaryTreeExtension.static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height_Rotation.static;
      BinaryTreeExtension.static.static = BinaryTreeExtension.static;
      BinaryTreeExtension.static.ES6 = BinaryTreeExtension as typeof BinaryTreeExtension['ES6'];
      BinaryTreeExtension.static.clone = cloneBinaryTreeExtension as typeof BinaryTreeExtension['clone'];
      BinaryTreeExtension.static.hof = {};
      $.initializeProperties(BinaryTreeExtension.static, BinaryTreeExtension);
      return BinaryTreeExtension;
    }
  ) as BinaryTreeExtension.Constructor as BinaryTreeExtension.Class;
  let BinaryTreeExtensionThunk = BinaryTreeExtension;
  
  let Static = BinaryTreeExtension().static;
  $.initializeProperties(Static, BinaryTreeExtension, 'ES6', 'clone', 'is', 'hof');
  
  return BinaryTreeExtension;
})();

interface BinaryTreeExtension<
  T0,
> extends
BinaryTreeExtension.Template<'BinaryTreeExtension_Height_Rotation', T0> {}

export {
  BinaryTreeExtension as BinaryTreeExtension_Height_Rotation,
  BinaryTreeExtensionMixin as BinaryTreeExtension_Height_Rotation_Mixin,
  BinaryTreeExtensionMixinPlus as BinaryTreeExtension_Height_Rotation_MixinPlus,
  BinaryTreeExtensionInternalKeys as BinaryTreeExtension_Height_Rotation_InternalKeys,
}
export default BinaryTreeExtension

import HKT = BinaryTreeExtension.HKT;

let newNAryTree = (
  <T0>(thisArg: BinaryTreeExtension<T.Any>, value: T0):
  BinaryTreeExtension<T0> => 
  new (thisArg.constructor/* || BinaryTreeExtension<T0>()*/)(value)
);

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree {
    interface KindToHKT<T0> {
      'BinaryTreeExtension_Height_Rotation T0': BinaryTreeExtension<T0>;
      'BinaryTreeExtension_Height_Rotation': BinaryTreeExtension<T0>;
    }
  }
}