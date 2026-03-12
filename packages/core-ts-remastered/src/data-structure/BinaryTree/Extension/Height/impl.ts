import * as T from 'lib/type'
import * as $ from 'lib/$'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {BinaryTree, BinaryTreeMixin, BinaryTreeMixinPlus} from 'lib/data-structure/BinaryTree/impl'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface BinaryTreeExtensionInternalKeys {
  readonly BinaryTreeExtension_Height: unique symbol;
  readonly height: unique symbol;
  readonly updateHeight: unique symbol;
  readonly updateAncestralHeight: unique symbol;
}
const BinaryTreeExtensionInternalKeys = {
  BinaryTreeExtension_Height: Symbol(),
  height: Symbol(),
  updateHeight: Symbol(),
  updateAncestralHeight: Symbol(),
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
      [_.BinaryTreeExtension_Height]: true;
      [_.height]: T.Int;
      [_.updateHeight]: () => void;
      [_.updateAncestralHeight]: () => void;
      BinaryTreeExtension_Height: (
        CallMethod<
          <TKey extends keyof Mixin<BinaryTree, T0>>(key: TKey) => Mixin<BinaryTree, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<BinaryTree, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<BinaryTree, T0>}
      );
      newNAryTree: (value: T0) => HKT<BinaryTree, T0>;
      clone: () => HKT<BinaryTree, T0>;
      maxHeightDiff: () => [tree: HKT<BinaryTree, T0>, heightDiff: T.Int];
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

  /*interface Constructor {
    <T0>(): $.Class<BinaryTreeExtension<T0>, [value: T0]>;
  }
  interface Class extends Constructor {
    height: <BinaryTree extends NAryTree.Kind, T0>(tree: BinaryTreeExtension_Height.Template<BinaryTree, T0> | null) => T.Int;
  }*/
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
      height: (tree: HKT<BinaryTree, T0> | null) => T.Int;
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
  interface Static extends HKT.Static<'BinaryTreeExtension_Height'> {}
  interface Constructor extends HKT.Constructor<'BinaryTreeExtension_Height'> {}
  interface Class extends Constructor {}
}

let BinaryTreeExtensionMixin = (
  <BinaryTree extends NAryTree.Kind, T0>() =>
  new $.Mixin<BinaryTreeExtension.Template.Mixin<BinaryTree, T0>, BinaryTreeExtension.Template.Super<BinaryTree, T0>>(
    new $.Class(function (this) {
      this[_.BinaryTreeExtension_Height] = true;
      this[_.height] = 0;
    }),
    BinaryTreeExtension => {
      BinaryTreeExtension.prototype.BinaryTreeExtension_Height = callMethod(BinaryTreeExtension, _) as typeof BinaryTreeExtension['prototype']['BinaryTreeExtension_Height'];

      let Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height.static;
      Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<BinaryTree, T.Any> => 
        target !== undefined && target !== null && target[_.BinaryTreeExtension_Height] === true
      );
      Static.height = tree => tree ? tree[_.height] : -1;
      let height = Static.height as HKT.Static<'BinaryTreeExtension_Height', T0>['height'];

      BinaryTreeExtension.prototype.new = function (this: BinaryTreeExtension<T0>, value) {
        return newNAryTree(this, value) as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype.newNAryTree = function (this: BinaryTreeExtension<T0>, value) {
        return this.BinaryTree()('newNAryTree')(value) as HKT<BinaryTree, typeof value>;
      };
      BinaryTreeExtension.prototype.clone = function (this: BinaryTreeExtension<T0>) {
        return this.BinaryTree()('clone')() as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype.toLabel = function (this: BinaryTreeExtension<T0>) {
        if (this.isNull()) {
          return 'null';
        }
        return `'${this.BinaryTree('_')('value')}'-${this[_.height]}`;
      };
      BinaryTreeExtension.prototype.setLeft = function (this: BinaryTreeExtension<T0>, left) {
        this.BinaryTree()('setLeft')(left as BinaryTreeExtension<T0>);
        this.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
      };
      BinaryTreeExtension.prototype.setRight = function (this: BinaryTreeExtension<T0>, right) {
        this.BinaryTree()('setRight')(right as BinaryTreeExtension<T0>);
        this.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
      };
      BinaryTreeExtension.prototype.transplant = function (this: BinaryTreeExtension<T0>, replacer) {
        let replacerOrThis = this.BinaryTree()('transplant')(replacer as BinaryTreeExtension<T0> | null);
        if (replacerOrThis && replacerOrThis !== this) {
          this.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
          replacerOrThis.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
        }
        this.BinaryTreeExtension_Height('_')('updateAncestralHeight')();
        return replacerOrThis as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype[_.updateHeight] = function (this: BinaryTreeExtension<T0>) {
        this[_.height] = max(height(this.BinaryTree('_')('left')), height(this.BinaryTree('_')('right'))) + 1;
      };
      // temporary solution to infinite parent that should not occur if implemented correctly
      BinaryTreeExtension.prototype[_.updateAncestralHeight] = function (this: BinaryTreeExtension<T0>) {
        let pointer: BinaryTreeExtension<T0> | null = this;
        let prev: BinaryTreeExtension<T0> | null = null;
        while (pointer && pointer !== prev) {
          pointer[_.updateHeight]();
          pointer = (prev = pointer).BinaryTree('_')('parent');
        }
      };
      BinaryTreeExtension.prototype[_.updateAncestralHeight] = function (this: BinaryTreeExtension<T0>) {
        let pointer: BinaryTreeExtension<T0> | null = this;
        while (pointer) {
          //console.log(pointer.toLabel());
          pointer[_.updateHeight]();
          pointer = pointer.BinaryTree('_')('parent');
        }
      };
      BinaryTreeExtension.prototype.maxHeightDiff = function (this: BinaryTreeExtension<T0>) {
        let maxHeightDiff = (tree: BinaryTreeExtension<T0>) => {
          let computeMaxHeightDiff = (function () {
            let maxTree = tree;
            let maxHeightDiff = -1;
            return 0 ||
            ((current?: [tree: BinaryTreeExtension<T0>, heightDiff: T.Int]):
            [max: [tree: BinaryTreeExtension<T0>, heightDiff: T.Int]][0] => (
              current ?
              maxHeightDiff < current[1] ?
              [maxTree = current[0], maxHeightDiff = current[1]] :
              [maxTree, maxHeightDiff] :
              [maxTree, maxHeightDiff]
            ));
          })();
          tree.postorderTraverse(tree => {
            let heightDiff = height(tree.BinaryTree('_')('left')) - height(tree.BinaryTree('_')('right'));
            heightDiff = $.T.Number.abs(heightDiff);
            computeMaxHeightDiff([tree, heightDiff]);
          });
          return computeMaxHeightDiff();
        };
        return maxHeightDiff(this) as [tree: HKT<BinaryTree, T0>, heightDiff: T.Int];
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
      type BinaryTree = 'BinaryTreeExtension_Height';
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
        let callMethod = NextBinaryTreeExtension.prototype.BinaryTreeExtension_Height;
        $.Class.clone(BinaryTreeExtension, NextBinaryTreeExtension);
        NextBinaryTreeExtension.prototype.BinaryTreeExtension_Height = callMethod;
        return NextBinaryTreeExtension;
      };
      BinaryTreeExtension.static = BinaryTreeExtension.prototype.BinaryTreeExtension_Height.static;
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
  $.initializeProperties(Static, BinaryTreeExtension, 'ES6', 'clone', 'is', 'hof', 'height');
  
  return BinaryTreeExtension;
})();

interface BinaryTreeExtension<
  T0
> extends
BinaryTreeExtension.Template<'BinaryTreeExtension_Height', T0> {}

export {
  BinaryTreeExtension as BinaryTreeExtension_Height,
  BinaryTreeExtensionMixin as BinaryTreeExtension_Height_Mixin,
  BinaryTreeExtensionMixinPlus as BinaryTreeExtension_Height_MixinPlus,
  BinaryTreeExtensionInternalKeys as BinaryTreeExtension_Height_InternalKeys,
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
      'BinaryTreeExtension_Height T0': BinaryTreeExtension<T0>;
      'BinaryTreeExtension_Height': BinaryTreeExtension<T0>;
    }
  }
}