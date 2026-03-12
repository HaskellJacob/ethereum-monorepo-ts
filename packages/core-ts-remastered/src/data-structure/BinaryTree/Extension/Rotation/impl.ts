import * as T from 'lib/type'
import * as $ from 'lib/$'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {BinaryTree, BinaryTreeMixin, BinaryTreeMixinPlus} from 'lib/data-structure/BinaryTree/impl'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface BinaryTreeExtensionInternalKeys {
  readonly BinaryTreeExtension_Rotation: unique symbol;
  readonly rotateLeft: unique symbol;
  readonly rotateRight: unique symbol;
}
const BinaryTreeExtensionInternalKeys = {
  BinaryTreeExtension_Rotation: Symbol(),
  rotateLeft: Symbol(),
  rotateRight: Symbol(),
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
      [_.BinaryTreeExtension_Rotation]: true;
      /** p => x => y becomes p => y => x */
      [_.rotateRight]: () => [x: HKT<BinaryTree, T0>, y: HKT<BinaryTree, T0>, p: HKT<BinaryTree, T0> | null];
      /** p => x => y becomes p => y => x */
      [_.rotateLeft]: () => [x: HKT<BinaryTree, T0>, y: HKT<BinaryTree, T0>, p: HKT<BinaryTree, T0> | null];
      BinaryTreeExtension_Rotation: (
        CallMethod<
          <TKey extends keyof Mixin<BinaryTree, T0>>(key: TKey) => Mixin<BinaryTree, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<BinaryTree, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<BinaryTree, T0>}
      );
      newNAryTree: (value: T0) => HKT<BinaryTree, T0>;
      clone: () => HKT<BinaryTree, T0>;
      rotateRight: () => [newRoot: HKT<BinaryTree, T0>][0];
      rotateLeft: () => [newRoot: HKT<BinaryTree, T0>][0];
    }

    interface Super<
      BinaryTree extends NAryTree.Kind,
      T0
    > extends
    BinaryTree.Template<BinaryTree, T0> {}

    interface MixinPlus<
      BinaryTree extends NAryTree.Kind,
      T0
    > extends
    BinaryTree.Template.MixinPlus<BinaryTree, T0>,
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
  interface Static extends HKT.Static<'BinaryTreeExtension_Rotation'> {}
  interface Constructor extends HKT.Constructor<'BinaryTreeExtension_Rotation'> {}
  interface Class extends Constructor {}
}

let BinaryTreeExtensionMixin = (
  <BinaryTree extends NAryTree.Kind, T0>() =>
  new $.Mixin<BinaryTreeExtension.Template.Mixin<BinaryTree, T0>, BinaryTreeExtension.Template.Super<BinaryTree, T0>>(
    new $.Class(function (this) {
      this[_.BinaryTreeExtension_Rotation] = true;
    }),
    BinaryTreeExtension => {
      BinaryTreeExtension.prototype.BinaryTreeExtension_Rotation = callMethod(BinaryTreeExtension, _) as typeof BinaryTreeExtension['prototype']['BinaryTreeExtension_Rotation'];

      let Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Rotation.static;
      Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Rotation.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<BinaryTree, T.Any> => 
        target !== undefined && target !== null && target[_.BinaryTreeExtension_Rotation] === true
      );

      BinaryTreeExtension.prototype.new = function (this: BinaryTreeExtension<T0>, value) {
        return newNAryTree(this, value) as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype.newNAryTree = function (this: BinaryTreeExtension<T0>, value) {
        return this.BinaryTree()('newNAryTree')(value) as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype.clone = function (this: BinaryTreeExtension<T0>) {
        return this.BinaryTree()('clone')() as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype[_.rotateRight] = function (this: BinaryTreeExtension<T0>) {
        let rotateRight: (x: BinaryTreeExtension<T0>) => [x: HKT<BinaryTree, T0>, y: HKT<BinaryTree, T0>, p: HKT<BinaryTree, T0> | null];
        rotateRight = x => {
          let y = x.BinaryTree('_')('left');
          if (y) {
            let z = y.BinaryTree('_')('right');
            let p = x.BinaryTree('_')('parent');
            
            //let k = x.BinaryTree()('transplant')(y);
            let k = x.BinaryTree('_')('transplant')(y);
            if (k !== x && k === y) {
            } else {// x was root
              let s = $.swap<BinaryTreeExtension<T0>>()({x, y}), _ = (x = s.x, y = s.y);
            }
            y.BinaryTree()('setRight')(x);
            x.BinaryTree()('setLeft')(z);
            return [x as HKT<BinaryTree, T0>, y as HKT<BinaryTree, T0>, p as HKT<BinaryTree, T0>];
          }
          throw new Error(`Right rotation is not possible at root for label=${x.toLabel()}.`);
        }
        return rotateRight(this);
      };
      BinaryTreeExtension.prototype[_.rotateLeft] = function (this: BinaryTreeExtension<T0>) {
        let rotateLeft: (x: BinaryTreeExtension<T0>) => [x: HKT<BinaryTree, T0>, y: HKT<BinaryTree, T0>, p: HKT<BinaryTree, T0> | null];
        rotateLeft = x => {
          let y = x.BinaryTree('_')('right');
          if (y) {
            let z = y.BinaryTree('_')('left');
            let p = x.BinaryTree('_')('parent');
            
            //let k = x.BinaryTree()('transplant')(y);
            let k = x.BinaryTree('_')('transplant')(y);
            if (k !== x && k === y) {
            } else {// x was root
              let s = $.swap<BinaryTreeExtension<T0>>()({x, y}), _ = (x = s.x, y = s.y);
            }
            y.BinaryTree()('setLeft')(x);
            x.BinaryTree()('setRight')(z);
            return [x as HKT<BinaryTree, T0>, y as HKT<BinaryTree, T0>, p as HKT<BinaryTree, T0>];
          }
          throw new Error(`Left rotation is not possible at root for label=${x.toLabel()}.`);
        }
        return rotateLeft(this);
      };
      BinaryTreeExtension.prototype.rotateRight = function (this: BinaryTreeExtension<T0>) {
        return 0 ||
        this.BinaryTreeExtension_Rotation('_')('rotateRight')()[1] as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype.rotateLeft = function (this: BinaryTreeExtension<T0>) {
        return 0 ||
        this.BinaryTreeExtension_Rotation('_')('rotateLeft')()[1] as HKT<BinaryTree, T0>;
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
  ($.applyR(_ => $.Mixin.compose(BinaryTreeExtensionMixin<BinaryTree, T0>())(_)))
  (_ => _)
);

let BinaryTreeExtension = (function (): BinaryTreeExtension.Class {
  let BinaryTreeExtension: BinaryTreeExtension.Class;
  BinaryTreeExtension = (
    <T0>() => {
      type BinaryTree = 'BinaryTreeExtension_Rotation';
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
        ($.applyR(_ => BinaryTreeExtensionMixin<BinaryTree, T0>()(_)))
        (_ => _);
      })() as typeof BinaryTreeExtension;
      let cloneBinaryTreeExtension = () => BinaryTreeExtensionThunk<T0>();
      cloneBinaryTreeExtension = () => {
        let NextBinaryTreeExtension = BinaryTreeExtensionThunk<T0>();
        let callMethod = NextBinaryTreeExtension.prototype.BinaryTreeExtension_Rotation;
        $.Class.clone(BinaryTreeExtension, NextBinaryTreeExtension);
        NextBinaryTreeExtension.prototype.BinaryTreeExtension_Rotation = callMethod;
        return NextBinaryTreeExtension;
      };
      BinaryTreeExtension.static = BinaryTreeExtension.prototype.BinaryTreeExtension_Rotation.static;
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
BinaryTreeExtension.Template<'BinaryTreeExtension_Rotation', T0> {}

export {
  BinaryTreeExtension as BinaryTreeExtension_Rotation,
  BinaryTreeExtensionMixin as BinaryTreeExtension_Rotation_Mixin,
  BinaryTreeExtensionMixinPlus as BinaryTreeExtension_Rotation_MixinPlus,
  BinaryTreeExtensionInternalKeys as BinaryTreeExtension_Rotation_InternalKeys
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
      'BinaryTreeExtension_Rotation T0': BinaryTreeExtension<T0>;
      'BinaryTreeExtension_Rotation': BinaryTreeExtension<T0>;
    }
  }
}