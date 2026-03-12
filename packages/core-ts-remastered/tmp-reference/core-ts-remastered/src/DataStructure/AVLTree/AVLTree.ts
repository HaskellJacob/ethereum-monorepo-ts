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
import {VectorES6 as Vector} from 'lib/DataStructure/Vector'

interface AVLTreeSymbols {
  readonly AVLTree: unique symbol;
  readonly TValue: unique symbol;
}
const AVLTreeSymbols = {
  AVLTree: Symbol('AVLTree<TValue>'),
  TValue: Symbol('TValue'),
} as AVLTreeSymbols;
let _ = AVLTreeSymbols;
let _0 = BinarySearchTreeExtension_Height_Rotation_Symbols;
let _1 = BinarySearchTreeSymbols;
let _2 = BinaryTreeExtension_Height_Rotation_Symbols;
let _3 = BinaryTreeExtension_Height_Symbols;
let _4 = BinaryTreeExtension_Rotation_Symbols;
let _5 = BinaryTreeSymbols;

declare namespace AVLTree {
  interface Class<TValue>
  extends 
  BinarySearchTreeExtension_Height_Rotation.Class<TValue> {
    [_.AVLTree]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TAVLTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>>
  extends
  AVLTree.Class<TValue>,
  BinarySearchTreeExtension_Height_Rotation.Template<TValue, TAVLTree> {
    AVLTree: <TName extends keyof (typeof _)>(this: TAVLTree, name: TName) => Template<TValue, TAVLTree>[(typeof _)[TName]];
    balanceFactor: (this: TAVLTree) => [balanceFactor: T.Int][0];
    balance: (this: TAVLTree) => void;
    validateHeight: (this: TAVLTree) => [isValid: T.Bool][0];
    validateBalance: (this: TAVLTree) => [isValid: T.Bool][0];
    isBalanced: (this: TAVLTree, onEncounterImbalance?: (tree: TAVLTree) => void) => T.Bool;
  }
  type Constructor = <TValue = T.Any>() => C.Class<AVLTree<TValue>> & C.Class<{}, [value: TValue]>;
  interface Static {
  }
  namespace Base {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> 
    extends
    BinarySearchTreeExtension_Height_Rotation.Template<TValue, TBinaryTree>, BinarySearchTreeExtension_Height_Rotation.Base.Template<TValue, TBinaryTree> {}
  }
  interface Base<TValue> extends Base.Template<TValue> {}
}
interface AVLTree<TValue = T.Any> 
extends
AVLTree.Template<TValue, AVLTree<TValue>>, AVLTree.Base.Template<TValue, AVLTree<TValue>>,
Fluent.Template<AVLTree<TValue>>, Fluent.Base.Template<AVLTree<TValue>> {}

let AVLTreeMixin = <TValue>() => new C.Mixin<
  C.Class<AVLTree<TValue>>, 
  C.Class<AVLTree.Base<TValue>>
>((SuperClass, enhanceThis) => (
  U.apply(P.Tuple(
    BinarySearchTree<TValue>(),
    BinaryTreeExtension_Height<TValue>(),
    BinaryTreeExtension_Height.height
  ))
  (([
    BinarySearchTree,
    BinaryTreeExtension_Height,
    height,
  ]) => {
    let AVLTree = new C.Class<AVLTree<TValue>>(
      function (this) {
        this[_.AVLTree] = true;
        this[_.TValue] = U.placeholder();
      }
    );
    AVLTree.prototype.balanceFactor = function (this) {
      return height(this[_5.left]) - height(this[_5.right]);
    };
    AVLTree.prototype.insert = function (this, value) {
      let balance: (tree: AVLTree<TValue> | null) => void = (
        tree => {
          while (tree) {
            let balanceFactor = tree.balanceFactor();
            if (balanceFactor > 1 && tree[_5.left]) {
              if (value < tree[_5.left]![_5.value]) {
                tree.rotateRight();
              } else {
                tree[_5.left]!.rotateLeft();
                tree.rotateRight();
              }
            } else if (balanceFactor < -1 && tree[_5.right]) {
              if (value > tree[_5.right]![_5.value]) {
                tree.rotateLeft();
              } else {
                tree[_5.right]!.rotateRight();
                tree.rotateLeft();
              }
            }
            tree = tree[_5.parent];
          }
        }
      );
      balance = tree => {
        if (tree) {
          tree.balance();
        }
      };
      let insertedTree = new C.Fn(BinarySearchTree.prototype.insert).apply(this, [value]) as AVLTree<TValue>;
      balance(insertedTree[_5.parent]);
      return insertedTree;
    };
    AVLTree.prototype.remove = function (this, value) {
      let tree = this.find(value);
      if (tree) {
        let removedTree = new C.Fn(BinarySearchTree.prototype.remove).apply(tree, [value]) as AVLTree<TValue>;
        let parent = tree.BinaryTree('parent');
        if (parent) {
          parent.balance();
        }
        return removedTree;
      }
      return null;
    };
    AVLTree.prototype.balance = function (this) {
      let balance: (tree: AVLTree<TValue> | null) => void = (
        tree => {
          while (tree) {
            let balanceFactor = tree.balanceFactor();
            if (balanceFactor > 1 && tree[_5.left]) {
              if (tree[_5.left]!.balanceFactor() > 0) {
                tree.rotateRight();
              } else {
                tree[_5.left]!.rotateLeft();
                tree.rotateRight();
              }
            } else if (balanceFactor < -1 && tree[_5.right]) {
              if (tree[_5.right]!.balanceFactor() < 0) {
                tree.rotateLeft();
              } else {
                tree[_5.right]!.rotateRight();
                tree.rotateLeft();
              }
            } else {
              tree = tree[_5.parent];
            }
          }
        }
      );
      return balance(this);
    };
    AVLTree.prototype.validateHeight = function (this) {
      let isValid = true;
      this.computeHeight((tree, height) => {
        isValid &&= tree[_3.height] == height;
      });
      return isValid;
    };
    AVLTree.prototype.validateBalance = function (this) {
      return this.isBalanced();
    };
    AVLTree.prototype.isBalanced = function (this, onEncounterImbalance = () => {}) {
      let isBalanced: T.Bool = true;
      this.breadthFirstSearch(tree => {
        if (tree.balanceFactor() < -1 || tree.balanceFactor() > 1) {
          onEncounterImbalance(tree);
          isBalanced = false;
        }
        return !isBalanced;
      });
      return isBalanced;
    };
    return AVLTree;
  })
));
let AVLTree = (function (): AVLTree.Constructor & AVLTree.Static {
  let AVLTree: AVLTree.Constructor;
  AVLTree = <TValue>() => (function () {
    let AVLTree: C.Class<AVLTree<TValue>> & C.Class<{}, [value: TValue]>;
    let BinaryTreeBase = BinaryTree.Base<TValue>();
    BinaryTreeBase.prototype.newBinaryTree = value => new (AVLTreeAlias<typeof value>())(value);
    AVLTree = (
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
      .with(
        AVLTreeMixin<TValue>()
      )
      .Class()
    );
    return AVLTree;
  })();
  return P.Object.assign(AVLTree, {

  });
})();
let AVLTreeAlias = AVLTree;

export {AVLTree, AVLTreeMixin, AVLTreeSymbols}