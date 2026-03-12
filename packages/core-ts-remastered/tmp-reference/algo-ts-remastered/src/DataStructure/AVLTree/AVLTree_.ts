import {Class} from 'lib/Common/Class'
import {define, swap, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTree} from 'lib/DataStructure/BinaryTree'
import {BinarySearchTree} from 'lib/DataStructure/BinarySearchTree'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'

const SymbolAVLTree = Symbol('AVLTree<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace AVLTree {
  interface Class<TValue> extends BinarySearchTree.Class<TValue> {
    [SymbolAVLTree]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TAVLTree extends AVLTree.Class<TValue>> 
  extends 
  AVLTree.Class<TValue>, Fields.Template<TValue, TAVLTree>, Methods.Template<TValue, TAVLTree>, 
  BinarySearchTree.Template<TValue, TAVLTree> 
  {}

  namespace Fields {
    interface Template<TValue, TAVLTree extends AVLTree.Class<TValue>> {
      height: T.Int;
    }
  }

  namespace Methods {
    interface Template<TValue, TAVLTree extends AVLTree.Class<TValue>> {
      rotateRight: (this: TAVLTree) => [newRoot: TAVLTree][0];
      rotateLeft: (this: TAVLTree) => [newRoot: TAVLTree][0];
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
let AVLTree = (function (): AVLTree.Constructor {
  let AVLTree = <TValue = any>(less: StrictWeakOrdering<TValue> = (a, b) => a < b) => (
    (function (BinarySearchTree, BinaryTree) {
      let AVLTree = Class.extend_({BinarySearchTree})(_ => (
        Class.create(function (this: AVLTree<TValue>, value: TValue) {
          (new (Fn(BinarySearchTree))).call(this, value);
          this.height = 0;
        })
      ));
      AVLTree.prototype.newBinaryTree = function (this, value) {
        return new AVLTree(value);
      };
      AVLTree.prototype.toLabel = function (this) {
        if (this.isNull()) {
          return 'null';
        }
        return `'${this.value}'-${this.height}`;
      };
      AVLTree.prototype.setLeft = function (this, left) {
        (new (Fn(BinarySearchTree.prototype.setLeft))).call(this, left);
        updateHeightRecursively(this);
      };
      AVLTree.prototype.setRight = function (this, right) {
        (new (Fn(BinarySearchTree.prototype.setRight))).call(this, right);
        updateHeightRecursively(this);
      };
      AVLTree.prototype.transplant = function (this, replacer) {
        let replacerOrThis = (new (Fn(BinaryTree.prototype.transplant))).call(this, replacer) as AVLTree<TValue> | null;
        if (replacerOrThis !== this) {
          updateHeightRecursively(replacerOrThis);
        }
        updateHeightRecursively(this);
        return replacerOrThis;
      };
      let max = StrictWeakOrdering.max<T.Int>((a, b) => a < b);
      let height: (tree: AVLTree<TValue> | null) => T.Int;
      height = tree => tree ? tree.height : -1;
      let updateHeightRecursively: (tree: AVLTree<TValue> | null) => void;
      updateHeightRecursively = tree => {
        let pointer = tree;
        while (pointer) {
          pointer.height = max(height(pointer.left), height(pointer.right)) + 1;
          pointer = pointer.parent;
        }
      };
      let updateHeight: (tree: AVLTree<TValue> | null) => void;
      updateHeight = tree => {
        if (tree) {
          tree.height = max(height(tree.left), height(tree.right)) + 1;
        }
      };

      AVLTree.prototype.rotateRight = function (this) {
        let rotateRight: (x: AVLTree<TValue>) => [y: AVLTree<TValue>][0];
        rotateRight = x => {
          let y = x.left;
          if (y) {
            let z = y.right;
            let p = x.parent;
            let k = (new (Fn(BinaryTree.prototype.transplant))).apply(x, [y]);
            if (k !== x && k === y) {
            } else {
              let s = swap<AVLTree<TValue>>()({x, y}), _ = (x = s.x, y = s.y);
            }
            (new (Fn(BinaryTree.prototype.setRight))).apply(y, [x]);
            (new (Fn(BinaryTree.prototype.setLeft))).apply(x, [z]);
            updateHeight(x);
            updateHeight(y);
            if (p && height(p) ^ (max(height(p.left), height(p.right)) + 1)) {
              updateHeightRecursively(p);
            }
            return y;
          }
          throw new Error(`Right rotation is not possible at root for label=${x.toLabel()}.`);
        }
        return rotateRight(this);
      };
      AVLTree.prototype.rotateLeft = function (this) {
        let rotateLeft: (x: AVLTree<TValue>) => [y: AVLTree<TValue>][0];
        rotateLeft = x => {
          let y = x.right;
          if (y) {
            let z = y.left;
            let p = x.parent;
            let k = (new (Fn(BinaryTree.prototype.transplant))).apply(x, [y]);
            if (k !== x && k === y) {
            } else {
              let s = swap<AVLTree<TValue>>()({x, y}), _ = (x = s.x, y = s.y);
            }
            (new (Fn(BinaryTree.prototype.setLeft))).apply(y, [x]);
            (new (Fn(BinaryTree.prototype.setRight))).apply(x, [z]);
            updateHeight(x);
            updateHeight(y);
            if (p && height(p) ^ (max(height(p.left), height(p.right)) + 1)) {
              updateHeightRecursively(p);
            }
            return y;
          }
          throw new Error(`Left rotation is not possible at root for label=${x.toLabel()}.`);
        }
        return rotateLeft(this);
      };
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
    })(BinarySearchTree(less), BinaryTree<TValue>())
  );
  return AVLTree;
})();

export {AVLTree}