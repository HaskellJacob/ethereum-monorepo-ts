import {Class} from 'lib/Common/Class'
import {define, pick, create_, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {NAryTree} from 'lib/DataStructure/NAryTree'
import {Vector} from 'lib/DataStructure/Vector'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinaryTree = Symbol('BinaryTree<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinaryTree {
  interface Class<TValue> extends NAryTree.Class {
    [SymbolBinaryTree]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue>>
  extends
  BinaryTree.Class<TValue>, Fields.Template<TValue, TBinaryTree>, Methods.Template<TValue, TBinaryTree>,
  NAryTree.Template<TBinaryTree>
  {}

  namespace Fields {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue>> {
      parent: TBinaryTree | null;
      left: TBinaryTree | null;
      right: TBinaryTree | null;
      value: TValue;
    }
  }

  namespace Methods {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue>> {
      setValue: (this: TBinaryTree, value: TValue) => void;
      setLeft: (this: TBinaryTree, left: TBinaryTree | null) => void;
      setRight: (this: TBinaryTree, right: TBinaryTree | null) => void;
      /**
       * If this is root, this is undetached and the content of this interchanges with that of replacer while this is returned. 
       * Otherwise, this is detached and replacer is attached while replacer is returned.
       */
      transplant: (this: TBinaryTree, replacer: TBinaryTree | null) => [replacerOrThis: TBinaryTree | null][0];
      clone: (this: TBinaryTree) => TBinaryTree;
      inorderTraverse: (this: TBinaryTree, callback: (tree: TBinaryTree) => void) => void;
      postorderTraverse: (this: TBinaryTree, callback: (tree: TBinaryTree) => void) => void;
      preorderTraverse: (this: TBinaryTree, callback: (tree: TBinaryTree) => void) => void;
      inorderTraverse_: (this: TBinaryTree, callback: (tree: TBinaryTree) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
      newBinaryTree: (this: TBinaryTree, value: TValue) => TBinaryTree;
      computeHeight: (this: TBinaryTree, callback: (tree: TBinaryTree, height: T.Int) => void) => void;
  
      inorderSuccessor: (this: TBinaryTree) => TBinaryTree | null;
      inorderPredecessor: (this: TBinaryTree) => TBinaryTree | null;
      inorderMin: (this: TBinaryTree) => TBinaryTree;
      inorderMax: (this: TBinaryTree) => TBinaryTree;

      preorderSuccessor: (this: TBinaryTree) => TBinaryTree | null;
      preorderPredecessor: (this: TBinaryTree) => TBinaryTree | null;
      preorderMin: (this: TBinaryTree) => TBinaryTree;
      preorderMax: (this: TBinaryTree) => TBinaryTree;
      
      postorderSuccessor: (this: TBinaryTree) => TBinaryTree | null;
      postorderPredecessor: (this: TBinaryTree) => TBinaryTree | null;
      postorderMin: (this: TBinaryTree) => TBinaryTree;
      postorderMax: (this: TBinaryTree) => TBinaryTree;

      deepestLeftmost: (this: TBinaryTree) => TBinaryTree;
      deepestRightmost: (this: TBinaryTree) => TBinaryTree;
      /** the closest non-null right sibling of the ancestor of this */
      closestAscendantRightSibling: (this: TBinaryTree) => TBinaryTree | null;
      /** the closest non-null left sibling of the ancestor of this */
      closestAscendantLeftSibling: (this: TBinaryTree) => TBinaryTree | null;
    }
  }

  interface Constructor {
    <TValue = any>(TValue?: TValue): Class.Constructor<BinaryTree<TValue>, [value: TValue]>;
    null: BinaryTree<any>;
  }
}
interface BinaryTree<TValue> extends BinaryTree.Template<TValue, BinaryTree<TValue>>, Fluent.Template<BinaryTree<TValue>> {}
let methods = listMethods<BinaryTree<any>>()(
  'setValue',
  'setLeft',
  'setRight',
  'isNull',
  'transplant',
  'isRoot',
  'isLeaf',
  'toLabel',
  'closestAscendant',
  'closestDescendants',
  'clone',
  'inorderTraverse',
  'postorderTraverse',
  'preorderTraverse',
  'inorderTraverse_',
  'computeHeight',
  'inorderMin',
  'inorderMax',
  'inorderSuccessor',
  'inorderPredecessor',
  'preorderMin',
  'preorderMax',
  'preorderSuccessor',
  'preorderPredecessor',
  'postorderMin',
  'postorderMax',
  'postorderSuccessor',
  'postorderPredecessor',
  'deepestLeftmost',
  'deepestRightmost',
  'closestAscendantLeftSibling',
  'closestAscendantRightSibling',
);
let BinaryTree = (function (): BinaryTree.Constructor {
  let BinaryTree = <TValue = any>(TValue?: TValue) => (
    (function (Fluent, NAryTree) {
      let BinaryTree = Class.extend_({Fluent, NAryTree})(_ => (
        Class.create(function (this: BinaryTree<TValue>, value: TValue) {
          (new (Fn(_.Fluent))).apply(this, []);
          (new (Fn(_.NAryTree))).apply(this, []);
          this.parent = this.left = this.right = null;
          this.value = value;
        }, prototype => pick(prototype, ...methods))
      ));
      BinaryTree.prototype.setValue = function (this, value) {
        this.value = value;
      };
      BinaryTree.prototype.setLeft = function (this, left) {
        this.left = left;
        if (left) {
          left.parent = this;
        }
      };
      BinaryTree.prototype.setRight = function (this, right) {
        this.right = right;
        if (right) {
          right.parent = this;
        }
      };
      BinaryTree.prototype.isNull = function (this) {
        return this === nullBinaryTree;
      };
      // backup
      BinaryTree.prototype.transplant = function (this, replacer) {
        if (!this.parent) {
          return this;
        }
        if (this.parent.left === this) {
          (new (Fn(BinaryTree.prototype.setLeft))).apply(this.parent, [replacer]);
        } else if (this.parent.right === this) {
          (new (Fn(BinaryTree.prototype.setRight))).apply(this.parent, [replacer]);
        }
        this.parent = null;
        return replacer;
      };
      BinaryTree.prototype.transplant = function (this, replacer) {
        if (this.parent) {
          if (this.parent.left === this) {
            (new (Fn(BinaryTree.prototype.setLeft))).apply(this.parent, [replacer]);
          } else if (this.parent.right === this) {
            (new (Fn(BinaryTree.prototype.setRight))).apply(this.parent, [replacer]);
          }
          this.parent = null;
          return replacer;
        } else if (replacer) {
          let {left, right, value} = this;
          this.value = replacer.value;
          (new (Fn(BinaryTree.prototype.setLeft))).apply(this, [replacer.left]);
          (new (Fn(BinaryTree.prototype.setRight))).apply(this, [replacer.right]);
          replacer.parent = null;
          replacer.value = value;
          (new (Fn(BinaryTree.prototype.setLeft))).apply(replacer, [left]);
          (new (Fn(BinaryTree.prototype.setRight))).apply(replacer, [right]);
          return this;
        }
        throw new Error(`BinaryTree.prototype.transplant is not possible for replacer=null and this.parent=null.`);
      };
      BinaryTree.prototype.isRoot = function (this) {
        return !this.parent;
      };
      BinaryTree.prototype.isLeaf = function (this) {
        return !this.left && !this.right;
      };
      BinaryTree.prototype.toLabel = function (this) {
        if (this.isNull()) {
          return 'null';
        }
        return `'${this.value}'`;
      };
      BinaryTree.prototype.closestAscendant = function (this) {
        return this.parent;
      };
      BinaryTree.prototype.closestDescendants = function (this) {
        let children = new (Vector<BinaryTree<TValue>>());
        if (!this.isNull()) {
          children.push(this.left || nullBinaryTree);
          children.push(this.right || nullBinaryTree);
        }
        return children;
      };
      BinaryTree.prototype.clone = function (this) {
        let clone: (tree: BinaryTree<TValue> | null) => [newTree: typeof tree][0];
        clone = define(f => (tree, clone = f()) => {
          if (tree) {
            let newTree = tree.newBinaryTree(tree.value);
            newTree.setLeft(clone(tree.left));
            newTree.setRight(clone(tree.right));
            return newTree;
          }
          return null;
        });
        clone = tree => {
          let clone: (tree: BinaryTree<TValue> | null, cont?: Trampoline.Cont<typeof tree>) => [newTree: typeof tree][0];
          clone = trampoline_((clone, tree, cont = tree => tree) => {
            if (tree) {
              let newTree = tree.newBinaryTree(tree.value);
              return (
                clone(tree.left, left => (
                  clone(tree.right, right => (
                    newTree.setLeft(left),
                    newTree.setRight(right),
                    cont(newTree)
                  ))
                ))
              );
            }
            return cont(null);
          });
          return clone(tree);
        };
        let newTree = this.newBinaryTree(this.value);
        newTree.setLeft(clone(this.left));
        newTree.setRight(clone(this.right));
        return newTree;
      };
      BinaryTree.prototype.inorderTraverse = function (this, callback) {
        let inorderTraverse: (tree: BinaryTree<TValue>) => void;
        inorderTraverse = define(f => (tree, inorderTraverse = f()) => {
          if (tree.left) inorderTraverse(tree.left);
          callback(tree);
          if (tree.right) inorderTraverse(tree.right);
        });
        inorderTraverse = tree => {
          let inorderTraverse: (tree: BinaryTree<TValue> | null, cont?: Trampoline.Cont<void>) => void;
          inorderTraverse = trampoline_((inorderTraverse, tree, cont = () => {}) => {
            if (tree) {
              return (
                inorderTraverse(tree.left, () => (
                  callback(tree),
                  inorderTraverse(tree.right, cont)
                ))
              );
            }
            return cont();
          });
          return inorderTraverse(tree);
        };
        inorderTraverse(this);
      };
      BinaryTree.prototype.postorderTraverse = function (this, callback) {
        let postorderTraverse: (tree: BinaryTree<TValue>) => void;
        postorderTraverse = define(f => (tree, postorderTraverse = f()) => {
          if (tree.left) postorderTraverse(tree.left);
          if (tree.right) postorderTraverse(tree.right);
          callback(tree);
        });
        postorderTraverse = tree => {
          let postorderTraverse: (tree: BinaryTree<TValue> | null, cont?: Trampoline.Cont<void>) => void;
          postorderTraverse = trampoline_((postorderTraverse, tree, cont = () => {}) => {
            if (tree) {
              return (
                postorderTraverse(tree.left, () => (
                  postorderTraverse(tree.right, () => (
                    callback(tree),
                    cont()
                  ))
                ))
              );
            }
            return cont();
          });
          return postorderTraverse(tree);
        };
        return postorderTraverse(this);
      };
      BinaryTree.prototype.preorderTraverse = function (this, callback) {
        let preorderTraverse: (tree: BinaryTree<TValue> | null) => void;
        preorderTraverse = define(f => (tree, preorderTraverse = f()) => {
          if (tree) {
            callback(tree);
            preorderTraverse(tree.left);
            preorderTraverse(tree.right);
          }
        });
        return preorderTraverse(this);
      };
      BinaryTree.prototype.inorderTraverse_ = function (this, callback) {
        let inorderTraverse: (tree: BinaryTree<TValue>) => [didBreak: T.Bool][0];
        inorderTraverse = define(f => (tree, inorderTraverse = f()) => {
          if (tree.left && inorderTraverse(tree.left)) {
            return true;
          };
          if (callback(tree)) {
            return true;
          };
          if (tree.right && inorderTraverse(tree.right)) {
            return true;
          }
          return false;
        });
        inorderTraverse = tree => {
          let inorderTraverse: (tree: BinaryTree<TValue> | null, cont?: Trampoline.Cont<[doBreak: T.Bool][0]>) => [didBreak: T.Bool][0];
          inorderTraverse = trampoline_((inorderTraverse, tree, cont = doBreak => doBreak) => {
            if (tree) {
              return (
                inorderTraverse(tree.left, doBreak => {
                  if (doBreak) {
                    return cont(doBreak);
                  }
                  doBreak = callback(tree);
                  if (doBreak) {
                    return cont(doBreak);
                  }
                  return inorderTraverse(tree.right, cont);
                })
              );
            }
            return cont(false);
          });
          return inorderTraverse(tree);
        };
        return inorderTraverse(this);
      };
      BinaryTree.prototype.newBinaryTree = function (this, value) {
        return new BinaryTree(value);
      };
      BinaryTree.prototype.computeHeight = function (this, callback) {
        let height: (tree: BinaryTree<TValue> | null) => T.Int = (
          tree => {
            if (tree) {
              let height = tree['_height_BinaryTree_'];
              return T.Int.Validator(height) ? height : -1;
            }
            return -1;
          }
        );
        let setHeight: (tree: BinaryTree<TValue>) => void = (
          (tree) => {
            tree['_height_BinaryTree_'] = max(height(tree.left), height(tree.right)) + 1;
          }
        );
        this.postorderTraverse(tree => {
          setHeight(tree);
          callback(tree, height(tree));
        });
      };
      BinaryTree.prototype.inorderMin = function (this) {
        let min: (tree: BinaryTree<TValue>) => BinaryTree<TValue>;
        min = define(f => (tree, min = f()) => (
          tree.left ? min(tree.left) : tree
        ));
        min = trampoline_((min, tree) => (
          tree.left ? min(tree.left) : tree
        ));
        return min(this);
      };
      BinaryTree.prototype.inorderMax = function (this) {
        let max: (tree: BinaryTree<TValue>) => BinaryTree<TValue>;
        max = define(f => (tree, max = f()) => (
          tree.right ? max(tree.right) : tree
        ));
        max = trampoline_((max, tree) => (
          tree.right ? max(tree.right) : tree
        ));
        return max(this);
      };
      BinaryTree.prototype.inorderSuccessor = function (this) {
        let successor: (tree: BinaryTree<TValue>, shouldSearchRight?: T.Bool) => BinaryTree<TValue> | null;
        successor = define(f => (tree, shouldSearchRight = true, successor = f()) => {
          if (shouldSearchRight && tree.right) {
            return tree.right.inorderMin();
          } else if (!tree.parent) {
            return null
          } else if (tree.parent.left === tree) {
            return tree.parent;
          } else {
            return successor(tree.parent, false);
          }
        });
        successor = trampoline_((successor, tree, shouldSearchRight = true) => {
          if (shouldSearchRight && tree.right) {
            return tree.right.inorderMin();
          } else if (!tree.parent) {
            return null
          } else if (tree.parent.left === tree) {
            return tree.parent;
          } else {
            return successor(tree.parent, false);
          }
        });
        return successor(this);
      };
      BinaryTree.prototype.inorderPredecessor = function (this) {
        let predecessor: (tree: BinaryTree<TValue>, shouldSearchLeft?: T.Bool) => BinaryTree<TValue> | null;
        predecessor = define(f => (tree, shouldSearchLeft = true, predecessor = f()) => {
          if (shouldSearchLeft && tree.left) {
            return tree.left.inorderMax();
          } else if (!tree.parent) {
            return null
          } else if (tree.parent.right === tree) {
            return tree.parent;
          } else {
            return predecessor(tree.parent, false);
          }
        });
        predecessor = trampoline_((predecessor, tree, shouldSearchLeft = true) => {
          if (shouldSearchLeft && tree.left) {
            return tree.left.inorderMax();
          } else if (!tree.parent) {
            return null
          } else if (tree.parent.right === tree) {
            return tree.parent;
          } else {
            return predecessor(tree.parent, false);
          }
        });
        return predecessor(this);
      };
      BinaryTree.prototype.preorderSuccessor = function (this) {
        let preorderSuccessor: (tree: BinaryTree<TValue> | null) => BinaryTree<TValue> | null;
        preorderSuccessor = tree => {
          if (tree) {
            if (tree.left) {
              tree = tree.left;
            } else {
              tree = tree.closestAscendantRightSibling();
            }
          }
          return tree;
        };
        return preorderSuccessor(this);
      };
      BinaryTree.prototype.preorderPredecessor = function (this) {
        let tree: BinaryTree<TValue> | null = this;
        if (!tree.parent || tree === tree.parent.left || !tree.parent.left) {
          tree = tree.parent;
        } else {
          tree = tree.parent.left;
          tree = tree.deepestRightmost();
        }
        return tree;
      };
      BinaryTree.prototype.preorderMin = function (this) {
        return this;
      };
      BinaryTree.prototype.preorderMax = function (this) {
        return this.deepestRightmost();
      };
      BinaryTree.prototype.postorderSuccessor = function (this) {
        let tree: BinaryTree<TValue> | null = this;
        if (!tree.parent || tree === tree.parent.right || !tree.parent.right) {
          tree = tree.parent;
        } else {
          tree = tree.parent.right;
          tree = tree.deepestLeftmost();
        }
        return tree;
      };
      BinaryTree.prototype.postorderPredecessor = function (this) {
        let postorderPredecessor: (tree: BinaryTree<TValue> | null) => BinaryTree<TValue> | null;
        postorderPredecessor = tree => {
          if (tree) {
            if (tree.right) {
              tree = tree.right;
            } else if (tree.left) {
              tree = tree.left;
            } else {
              tree = tree.closestAscendantLeftSibling();
            }
          }
          return tree;
        };
        return postorderPredecessor(this);
      };
      BinaryTree.prototype.postorderMin = function (this) {
        return this.deepestLeftmost();
      };
      BinaryTree.prototype.postorderMax = function (this) {
        return this;
      };
      BinaryTree.prototype.deepestLeftmost = function (this) {
        let deepestLeftmost: (tree: BinaryTree<TValue>) => BinaryTree<TValue>;
        deepestLeftmost = tree => {
          while (!tree.left && tree.right) {
            tree = tree.right;
          }
          while (tree.left) {
            while (tree.left) {
              tree = tree.left;
            }
            if (tree.right) {
              tree = tree.right;
            }
          }
          return tree;
        };
        return deepestLeftmost(this);
      };
      BinaryTree.prototype.deepestRightmost = function (this) {
        let deepestRightmost: (tree: BinaryTree<TValue>) => BinaryTree<TValue>;
        deepestRightmost = tree => {
          while (!tree.right && tree.left) {
            tree = tree.left;
          }
          while (tree.right) {
            while (tree.right) {
              tree = tree.right;
            }
            if (tree.left) {
              tree = tree.left;
            }
          }
          return tree;
        };
        return deepestRightmost(this);
      };
      BinaryTree.prototype.closestAscendantRightSibling = function (this) {
        let closestAscendantRightSibling: (tree: BinaryTree<TValue> | null) => BinaryTree<TValue> | null;
        closestAscendantRightSibling = tree => {
          if (tree) {
            let prevTree = tree;
            while (tree && (!tree.right || tree.right === prevTree)) {
              prevTree = tree;
              tree = tree.parent;
            }
            if (tree) {
              tree = tree.right;
            }
          }
          return tree;
        };
        return closestAscendantRightSibling(this);
      };
      BinaryTree.prototype.closestAscendantLeftSibling = function (this) {
        let closestAscendantLeftSibling: (tree: BinaryTree<TValue> | null) => BinaryTree<TValue> | null;
        closestAscendantLeftSibling = tree => {
          if (tree) {
            let prevTree = tree;
            while (tree && (!tree.left || tree.left === prevTree)) {
              prevTree = tree;
              tree = tree.parent;
            }
            if (tree) {
              tree = tree.left;
            }
          }
          return tree;
        };
        return closestAscendantLeftSibling(this);
      };
      return BinaryTree;
    })(Fluent(), NAryTree())
  );
  let nullBinaryTree = new (BinaryTree())(placeholder());
  return Object.assign(BinaryTree, {null: nullBinaryTree});
})();
let max = StrictWeakOrdering.max<T.Int>((a, b) => a < b);

export {BinaryTree}