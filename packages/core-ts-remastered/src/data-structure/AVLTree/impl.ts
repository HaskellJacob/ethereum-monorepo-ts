import * as T from 'lib/type'
import * as $ from 'lib/$'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {BinaryTreeExtension_Height} from 'lib/data-structure/BinaryTree/Extension/Height/impl'
import {BinarySearchTreeExtension_Height_Rotation, BinarySearchTreeExtension_Height_Rotation_Mixin, BinarySearchTreeExtension_Height_Rotation_MixinPlus} from 'lib/data-structure/BinarySearchTree/Extension/Height_Rotation/impl'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface AVLTreeInternalKeys {
  readonly AVLTree: unique symbol;
}
const AVLTreeInternalKeys = {
  AVLTree: Symbol(),
} as AVLTreeInternalKeys;
let _ = AVLTreeInternalKeys;

declare namespace AVLTree {
  type HKT<AVLTree extends NAryTree.Kind, T0> = NAryTree.HKT<AVLTree, T0>;

  interface Template<
    AVLTree extends NAryTree.Kind,
    T0
  > extends
  AVLTree.Template.Super<AVLTree, T0>,
  AVLTree.Template.Mixin<AVLTree, T0> {}

  namespace Template {
    interface Mixin<
      AVLTree extends NAryTree.Kind,
      T0
    > {
      [_.AVLTree]: true;
      AVLTree: (
        CallMethod<
          <TKey extends keyof Mixin<AVLTree, T0>>(key: TKey) => Mixin<AVLTree, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<AVLTree, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<AVLTree, T0>}
      );
      newNAryTree: (value: T0) => HKT<AVLTree, T0>;
      clone: () => HKT<AVLTree, T0>;
      balanceFactor: () => [balanceFactor: T.Int][0];
      balance: () => void;
      validateHeight: () => [isValid: T.Bool][0];
      validateBalance: () => [isValid: T.Bool][0];
      isBalanced: (onEncounterImbalance?: (tree: HKT<AVLTree, T0>) => void) => T.Bool;
    }

    interface Super<
      AVLTree extends NAryTree.Kind,
      T0
    > extends
    BinarySearchTreeExtension_Height_Rotation.Template<AVLTree, T0> {}

    interface MixinPlus<
      AVLTree extends NAryTree.Kind,
      T0
    > extends
    BinarySearchTreeExtension_Height_Rotation.Template.MixinPlus<AVLTree, T0>,
    AVLTree.Template.Mixin<AVLTree, T0> {}
  }

  namespace HKT {
    interface Static<
      AVLTree extends NAryTree.Kind,
      T0 = T.Any
    > {
      static: HKT.Static<AVLTree, T0>;
      ES6: HKT.Static<AVLTree, T0> & {
        new <T0>(value: T0): HKT<AVLTree, T0>;
        <T0>(value: T0): void;
      };
      clone: () => (
        $.Class<HKT<AVLTree, T0>, [value: T0]> &
        HKT.Static<AVLTree, T0>
      );
      is: (target: T.Any) => target is HKT<AVLTree, T.Any>;
      hof: AVLTree.HigherOrderFunctions;
    }
    interface Constructor<
      AVLTree extends NAryTree.Kind
    > extends HKT.Static<AVLTree> {
      <T0>(): 
      $.Class<HKT<AVLTree, T0>, [value: T0]> &
      HKT.Static<AVLTree, T0>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'AVLTree'> {}
  interface Constructor extends HKT.Constructor<'AVLTree'> {}
  interface Class extends Constructor {}
}

let AVLTreeMixin = (
  <AVLTree extends NAryTree.Kind, T0>() =>
  new $.Mixin<AVLTree.Template.Mixin<AVLTree, T0>, AVLTree.Template.Super<AVLTree, T0>>(
    new $.Class(function (this) {
      this[_.AVLTree] = true;
    }),
    AVLTree => {
      AVLTree.prototype.AVLTree = callMethod(AVLTree, _) as typeof AVLTree['prototype']['AVLTree'];

      let Static = AVLTree.prototype.AVLTree.static;
      Static = AVLTree.prototype.AVLTree.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<AVLTree, T.Any> => 
        target !== undefined && target !== null && target[_.AVLTree] === true
      );

      let height = BinaryTreeExtension_Height.height as BinaryTreeExtension_Height.HKT.Static<'AVLTree', T0>['height'];

      AVLTree.prototype.new = function (this: HKT<'AVLTree', T0>, value) {
        return newNAryTree(this, value) as HKT<AVLTree, T0>;
      };
      AVLTree.prototype.newNAryTree = function (this: HKT<'AVLTree', T0>, value) {
        return this.BinarySearchTreeExtension_Height_Rotation()('newNAryTree')(value) as HKT<AVLTree, T0>;
      };
      AVLTree.prototype.clone = function (this: HKT<'AVLTree', T0>) {
        return this.BinarySearchTreeExtension_Height_Rotation()('clone')() as HKT<AVLTree, T0>;
      };
      AVLTree.prototype.balanceFactor = function (this: HKT<'AVLTree', T0>) {
        return height(this.BinaryTree('_')('left')) - height(this.BinaryTree('_')('right'));
      };
      AVLTree.prototype.insert = function (this: HKT<'AVLTree', T0>, value) {
        let balance: (tree: HKT<'AVLTree', T0> | null) => void;
        balance = tree => {
          let left: HKT<'AVLTree', T0> | null = null;
          let right: HKT<'AVLTree', T0> | null = null;
          while (tree) {
            let balanceFactor = tree.balanceFactor();
            if (balanceFactor > 1 && (left = tree.BinaryTree('_')('left'))) {
              if (value < left.BinaryTree('_')('value')) {
                tree.rotateRight();
              } else {
                left.rotateLeft();
                tree.rotateRight();
              }
            } else if (balanceFactor < -1 && (right = tree.BinaryTree('_')('right'))) {
              if (value > right.BinaryTree('_')('value')) {
                tree.rotateLeft();
              } else {
                right.rotateRight();
                tree.rotateLeft();
              }
            }
            tree = tree.BinaryTree('_')('parent');
          }
        };
        balance = tree => {
          if (tree) {
            tree.balance();
          }
        };
        let insertedTree = this.BinarySearchTree()('insert')(value) as HKT<'AVLTree', T0>;
        balance(insertedTree.BinaryTree('_')('parent'));
        return insertedTree as HKT<AVLTree, T0>;
      };
      AVLTree.prototype.remove = function (this: HKT<'AVLTree', T0>, value) {
        let tree = this.find(value);
        if (tree) {
          let removedTree = tree.BinarySearchTree()('remove')(value) as HKT<'AVLTree', T0>;
          let parent = tree.BinaryTree('_')('parent');
          if (parent) {
            parent.balance();
          }
          return removedTree as HKT<AVLTree, T0>;
        }
        return null;
      };
      AVLTree.prototype.balance = function (this: HKT<'AVLTree', T0>) {
        let balance: (tree: HKT<'AVLTree', T0> | null) => void;
        balance = tree => {
          let left: HKT<'AVLTree', T0> | null = null;
          let right: HKT<'AVLTree', T0> | null = null;
          while (tree) {
            let balanceFactor = tree.balanceFactor();
            if (balanceFactor > 1 && (left = tree.BinaryTree('_')('left'))) {
              if (left.balanceFactor() > 0) {
                tree.rotateRight();
              } else {
                left.rotateLeft();
                tree.rotateRight();
              }
            } else if (balanceFactor < -1 && (right = tree.BinaryTree('_')('right'))) {
              if (right.balanceFactor() < 0) {
                tree.rotateLeft();
              } else {
                right.rotateRight();
                tree.rotateLeft();
              }
            } else {
              tree = tree.BinaryTree('_')('parent');
            }
          }
        };
        return balance(this);
      };
      AVLTree.prototype.validateHeight = function (this: HKT<'AVLTree', T0>) {
        let isValid = true;
        this.computeHeight((tree, height) => {
          isValid &&= tree.BinaryTreeExtension_Height('_')('height') == height;
        });
        return isValid;
      };
      AVLTree.prototype.validateBalance = function (this: HKT<'AVLTree', T0>) {
        return this.isBalanced();
      };
      AVLTree.prototype.isBalanced = function (this: HKT<'AVLTree', T0>, onEncounterImbalance = () => {}) {
        let isBalanced: T.Bool = true;
        this.breadthFirstSearch(tree => {
          if (tree.balanceFactor() < -1 || tree.balanceFactor() > 1) {
            onEncounterImbalance(tree as HKT<AVLTree, T0>);
            isBalanced = false;
          }
          return !isBalanced;
        });
        return isBalanced;
      };
      return AVLTree;
    }
  )
);

let AVLTreeMixinPlus = (
  <AVLTree extends NAryTree.Kind, T0>():
  $.Mixin<AVLTree.Template.MixinPlus<AVLTree, T0>, NAryTree.Template.Super<AVLTree, T0>> =>
  $.applyL($.Mixin.identity<NAryTree.Template.Super<AVLTree, T0>>())
  ($.applyR(_ => $.Mixin.compose(BinarySearchTreeExtension_Height_Rotation_MixinPlus<AVLTree, T0>())(_)))
  ($.applyR(_ => $.Mixin.compose(AVLTreeMixin<AVLTree, T0>())(_)))
  (_ => _)
);

let AVLTree = (function (): AVLTree.Class {
  let AVLTree: AVLTree.Class;
  AVLTree = (
    <T0>() => {
      let AVLTree:
        $.Class<HKT<'AVLTree', T0>, [value: T0]> &
        HKT.Static<'AVLTree'> & 
        {hof: AVLTree.HigherOrderFunctions};
      AVLTree = (function (): $.Class<HKT<'AVLTree', T0>, [value: T0]> {
        return 0 ||
        $.applyL(NAryTree.Super<'AVLTree', T0>())
        ($.applyR(_ => AVLTreeMixinPlus<'AVLTree', T0>()(_)))
        (_ => _);
      })() as typeof AVLTree;
      let cloneAVLTree = () => AVLTreeThunk<T0>();
      cloneAVLTree = () => {
        let NextAVLTree = AVLTreeThunk<T0>();
        let callMethod = NextAVLTree.prototype.AVLTree;
        $.Class.clone(AVLTree, NextAVLTree);
        NextAVLTree.prototype.AVLTree = callMethod;
        return NextAVLTree;
      };
      AVLTree.static = AVLTree.prototype.AVLTree.static;
      AVLTree.static.static = AVLTree.static;
      AVLTree.static.ES6 = AVLTree as typeof AVLTree['ES6'];
      AVLTree.static.clone = cloneAVLTree;
      AVLTree.static.hof = {};
      $.initializeProperties(AVLTree.static, AVLTree);
      return AVLTree;
    }
  ) as AVLTree.Constructor as AVLTree.Class;
  let AVLTreeThunk = AVLTree;
  
  let Static = AVLTree().static;
  $.initializeProperties(Static, AVLTree);
  
  return AVLTree;
})();

interface AVLTree<
  T0
> extends
AVLTree.Template<'AVLTree', T0> {}

export {
  AVLTree,
  AVLTreeMixin,
  AVLTreeMixinPlus,
  AVLTreeInternalKeys,
}
export default AVLTree;

import HKT = AVLTree.HKT;

let newNAryTree = (
  <T0>(thisArg: HKT<'AVLTree', T.Any>, value: T0):
  HKT<'AVLTree', T0> => 
  new (thisArg.constructor/* || AVLTree<T0>()*/)(value)
);

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree {
    interface KindToHKT<T0> {
      'AVLTree T0': AVLTree<T0>;
      'AVLTree': AVLTree<T0>;
    }
  }
}