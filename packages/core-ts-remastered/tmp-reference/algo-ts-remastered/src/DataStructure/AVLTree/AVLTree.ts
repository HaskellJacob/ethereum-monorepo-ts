import {Class} from 'lib/Common/Class'
import {define, pick, swap, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTree} from 'lib/DataStructure/BinaryTree'
import {BinarySearchTreeExtension_Height_Rotation} from 'lib/DataStructure/BinarySearchTree/Extension/Height_Rotation'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolAVLTree = Symbol('AVLTree<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace AVLTree {
  interface Class<TValue> extends BinarySearchTreeExtension_Height_Rotation.Class<TValue> {
    [SymbolAVLTree]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TAVLTree extends AVLTree.Class<TValue>> 
  extends 
  AVLTree.Class<TValue>, Fields.Template<TValue, TAVLTree>, Methods.Template<TValue, TAVLTree>, 
  BinarySearchTreeExtension_Height_Rotation.Template<TValue, TAVLTree> 
  {}

  namespace Fields {
    interface Template<TValue, TAVLTree extends AVLTree.Class<TValue>> {
      height: T.Int;
    }
  }

  namespace Methods {
    interface Template<TValue, TAVLTree extends AVLTree.Class<TValue>> {
      balanceFactor: (this: TAVLTree) => [balanceFactor: T.Int][0];
      balance: (this: TAVLTree) => void;
      validateHeight: (this: TAVLTree) => [isValid: T.Bool][0];
      validateBalance: (this: TAVLTree) => [isValid: T.Bool][0];
      isBalanced: (this: TAVLTree, onEncounterImbalance?: (tree: TAVLTree) => void) => T.Bool;
    }
  }

  interface Constructor {
    <TValue = any>(less?: StrictWeakOrdering<TValue>): Class.Constructor<AVLTree<TValue>, [value: TValue]>;
  }
}
interface AVLTree<TValue> extends AVLTree.Template<TValue, AVLTree<TValue>>, Fluent.Template<AVLTree<TValue>> {}
let methods = listMethods<AVLTree<any>>()(
  'balanceFactor',
  'insert',
  'balance',
  'validateHeight',
  'validateBalance',
  'isBalanced',
);
let AVLTree = (function (): AVLTree.Constructor {
  let AVLTree = <TValue = any>(less: StrictWeakOrdering<TValue> = (a, b) => a < b) => (
    (function (BinarySearchTree, BinaryTree) {
      let AVLTree = Class.extend_({BinarySearchTree})(_ => (
        Class.create(function (this: AVLTree<TValue>, value: TValue) {
          (new (Fn(_.BinarySearchTree))).call(this, value);
          this.height = 0;
        }, prototype => pick(prototype, ...methods))
      ));
      AVLTree.prototype.newBinaryTree = function (this, value) {
        return new AVLTree(value);
      };
      let height: (tree: AVLTree<TValue> | null) => T.Int;
      height = BinarySearchTree.prototype._height;

      AVLTree.prototype.balanceFactor = function (this) {
        return height(this.left) - height(this.right);
      };
      AVLTree.prototype.insert = function (this, value) {
        let balance: (tree: AVLTree<TValue> | null) => void = (
          tree => {
            while (tree) {
              let balanceFactor = tree.balanceFactor();
              if (balanceFactor > 1 && tree.left) {
                if (value < tree.left.value) {
                  tree.rotateRight();
                } else {
                  tree.left.rotateLeft();
                  tree.rotateRight();
                }
              } else if (balanceFactor < -1 && tree.right) {
                if (value > tree.right.value) {
                  tree.rotateLeft();
                } else {
                  tree.right.rotateRight();
                  tree.rotateLeft();
                }
              }
              tree = tree.parent;
            }
          }
        );
        balance = tree => {
          if (tree) {
            tree.balance();
          }
        };
        let insertedTree = (new (Fn(BinarySearchTree.prototype.insert))).call(this, value) as AVLTree<TValue>;
        balance(insertedTree.parent);
        return insertedTree;
      };
      AVLTree.prototype.balance = function (this) {
        let balance: (tree: AVLTree<TValue> | null) => void = (
          tree => {
            while (tree) {
              let balanceFactor = tree.balanceFactor();
              if (balanceFactor > 1 && tree.left) {
                if (tree.left.balanceFactor() > 0) {
                  tree.rotateRight();
                } else {
                  tree.left.rotateLeft();
                  tree.rotateRight();
                }
              } else if (balanceFactor < -1 && tree.right) {
                if (tree.right.balanceFactor() < 0) {
                  tree.rotateLeft();
                } else {
                  tree.right.rotateRight();
                  tree.rotateLeft();
                }
              } else {
                tree = tree.parent;
              }
            }
          }
        );
        return balance(this);
      };
      AVLTree.prototype.validateHeight = function (this) {
        let isValid = true;
        this.computeHeight((tree, height) => {
          isValid &&= tree.height == height;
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
    })(BinarySearchTreeExtension_Height_Rotation(less), BinaryTree<TValue>())
  );
  return AVLTree;
})();
let max = StrictWeakOrdering.max<T.Int>((a, b) => a < b);

export {AVLTree}