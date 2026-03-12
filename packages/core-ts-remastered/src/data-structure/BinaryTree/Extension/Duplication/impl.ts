import * as T from 'lib/type'
import * as $ from 'lib/$'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {BinaryTree, BinaryTreeMixin, BinaryTreeMixinPlus} from 'lib/data-structure/BinaryTree/impl'
import {Array} from 'lib/data-structure/Array/impl'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface BinaryTreeExtensionInternalKeys {
  readonly BinaryTreeExtension_Duplication: unique symbol;
  readonly values: unique symbol;
}
const BinaryTreeExtensionInternalKeys = {
  BinaryTreeExtension_Duplication: Symbol(),
  values: Symbol(),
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
      [_.BinaryTreeExtension_Duplication]: true;
      [_.values]: T0[];
      BinaryTreeExtension_Duplication: (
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
  interface Static extends HKT.Static<'BinaryTreeExtension_Duplication'> {}
  interface Constructor extends HKT.Constructor<'BinaryTreeExtension_Duplication'> {}
  interface Class extends Constructor {}
}

let BinaryTreeExtensionMixin = (
  <BinaryTree extends NAryTree.Kind, T0>() =>
  new $.Mixin<BinaryTreeExtension.Template.Mixin<BinaryTree, T0>, BinaryTreeExtension.Template.Super<BinaryTree, T0>>(
    new $.Class(function (this) {
      this[_.BinaryTreeExtension_Duplication] = true;
      this[_.values] = [this.ctorArgs()[0]];
    }),
    BinaryTreeExtension => {
      BinaryTreeExtension.prototype.BinaryTreeExtension_Duplication = callMethod(BinaryTreeExtension, _) as typeof BinaryTreeExtension['prototype']['BinaryTreeExtension_Duplication'];

      let Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Duplication.static;
      Static = BinaryTreeExtension.prototype.BinaryTreeExtension_Duplication.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<BinaryTree, T.Any> => 
        target !== undefined && target !== null && target[_.BinaryTreeExtension_Duplication] === true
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
      BinaryTreeExtension.prototype[BinaryTree._['swapValue']] = function (this: BinaryTreeExtension<T0>, other) {
        this.BinaryTree('_static')('swapValue')(other as BinaryTreeExtension<T0>);
        let {[_.values]: values} = this;
        this[_.values] = other[_.values];
        other[_.values] = values;
      };
      BinaryTreeExtension.prototype.setValue = function (this: BinaryTreeExtension<T0>, value) {
        this.BinaryTree()('setValue')(value);
        this[_.values].push(value);
      };
      BinaryTreeExtension.prototype.toLabel = function (this: BinaryTreeExtension<T0>) {
        if (this.isNull()) {
          return 'null';
        }
        return `[${new Array.ES6(this[_.values]).map(value => `'${value}'`)}]`;
      };
      BinaryTreeExtension.prototype.clone = function (this: BinaryTreeExtension<T0>) {
        let clone: (tree: BinaryTreeExtension<T0> | null) => [newTree: typeof tree][0];
        clone = $.Y(clone => (tree) => {
          if (tree && tree[_.values].length != 0) {
            let values = tree[_.values];
            let newTree = tree.newNAryTree(values[0]);
            for (let i = 1, n = values.length; i ^ n; i++) {
              newTree.setValue(values[i]);
            }
            newTree.setLeft(clone(tree.BinaryTree('_')('left')));
            newTree.setRight(clone(tree.BinaryTree('_')('right')));
            return newTree;
          }
          return null;
        });
        let newTree = clone(this);
        if (!newTree) {
          throw new Error(`The tree cannot be cloned.`);
        }
        return newTree as HKT<BinaryTree, T0>;
      };
      BinaryTreeExtension.prototype.localSize = function (this: BinaryTreeExtension<T0>) {
        return this[_.values].length;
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
      type BinaryTree = 'BinaryTreeExtension_Duplication';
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
        let callMethod = NextBinaryTreeExtension.prototype.BinaryTreeExtension_Duplication;
        $.Class.clone(BinaryTreeExtension, NextBinaryTreeExtension);
        NextBinaryTreeExtension.prototype.BinaryTreeExtension_Duplication = callMethod;
        return NextBinaryTreeExtension;
      };
      BinaryTreeExtension.static = BinaryTreeExtension.prototype.BinaryTreeExtension_Duplication.static;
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
  T0
> extends
BinaryTreeExtension.Template<'BinaryTreeExtension_Duplication', T0> {}

export {
  BinaryTreeExtension as BinaryTreeExtension_Duplication,
  BinaryTreeExtensionMixin as BinaryTreeExtension_Duplication_Mixin,
  BinaryTreeExtensionMixinPlus as BinaryTreeExtension_Duplication_MixinPlus,
  BinaryTreeExtensionInternalKeys as BinaryTreeExtension_Duplication_InternalKeys,
}
export default BinaryTreeExtension;

import HKT = BinaryTreeExtension.HKT;

let newNAryTree = (
  <T0>(thisArg: BinaryTreeExtension<T.Any>, value: T0):
  BinaryTreeExtension<T0> => 
  new (thisArg.constructor/* || BinaryTreeExtension<T0>()*/)(value)
);

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree {
    interface KindToHKT<T0> {
      'BinaryTreeExtension_Duplication T0': BinaryTreeExtension<T0>;
      'BinaryTreeExtension_Duplication': BinaryTreeExtension<T0>;
    }
  }
}