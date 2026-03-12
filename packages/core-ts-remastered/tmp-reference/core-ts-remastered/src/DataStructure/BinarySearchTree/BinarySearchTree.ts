import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Fluent, FluentMixin, FluentSymbols} from 'lib/DataStructure/Fluent'
import {NAryTree, NAryTreeMixin, NAryTreeSymbols} from 'lib/DataStructure/NAryTree'
import {BinaryTree, BinaryTreeMixin, BinaryTreeSymbols} from 'lib/DataStructure/BinaryTree/BinaryTree'
import {VectorES6 as Vector} from 'lib/DataStructure/Vector'

interface BinarySearchTreeSymbols {
  readonly BinarySearchTree: unique symbol;
  readonly TValue: unique symbol;
  readonly less: unique symbol;
}
const BinarySearchTreeSymbols = {
  BinarySearchTree: Symbol('BinarySearchTree<TValue>'),
  TValue: Symbol('TValue'),
} as BinarySearchTreeSymbols;
let _ = BinarySearchTreeSymbols;
let _0 = BinaryTreeSymbols;

declare namespace BinarySearchTree {
  interface Class<TValue>
  extends
  BinaryTree.Class<TValue> {
    [_.BinarySearchTree]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TBinarySearchTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> 
  extends 
  BinarySearchTree.Class<TValue>,
  BinaryTree.Template<TValue, TBinarySearchTree> {
    less: C.StrictWeakOrdering<TValue>;
    insert: (this: TBinarySearchTree, value: TValue) => [insertedTree: TBinarySearchTree][0];
    remove: (this: TBinarySearchTree, value: TValue) => [removedTree: TBinarySearchTree | null][0];
    find: (this: TBinarySearchTree, value: TValue) => [subtree: TBinarySearchTree | null][0];
    findClosest: (this: TBinarySearchTree, value: TValue) => [subtree: TBinarySearchTree][0];
    min: (this: TBinarySearchTree) => TBinarySearchTree;
    max: (this: TBinarySearchTree) => TBinarySearchTree;
    successor: (this: TBinarySearchTree) => TBinarySearchTree | null;
    predecessor: (this: TBinarySearchTree) => TBinarySearchTree | null;
    validateBST: (this: TBinarySearchTree, method?: 'naive' | 'efficient_lowerUpperLimits' | 'efficient_inorderTraverse') => [isValid: T.Bool][0];
    equal: (this: TBinarySearchTree, another: TBinarySearchTree) => T.Bool;
    inorderEqual: (this: TBinarySearchTree, another: TBinarySearchTree) => T.Bool;
    preorderEqual: (this: TBinarySearchTree, another: TBinarySearchTree) => T.Bool;
    postorderEqual: (this: TBinarySearchTree, another: TBinarySearchTree) => T.Bool;
    shallowEqual: (this: TBinarySearchTree, another: TBinarySearchTree) => T.Bool;
    compare: (
      (this: TBinarySearchTree, another: TBinarySearchTree, 
        begin: (tree: TBinarySearchTree) => TBinarySearchTree,
        next: (tree: TBinarySearchTree) => TBinarySearchTree | null,
        compare: (tree0: TBinarySearchTree, tree1: TBinarySearchTree) => T.Bool) => 
      T.Bool
    );
  }
  type Constructor = <TValue = T.Any>() => C.Class<BinarySearchTree<TValue>> & C.Class<{}, [value: TValue]>;
  interface Static {
  }
  namespace Base {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>>
    extends 
    BinaryTree.Template<TValue, TBinaryTree>, BinaryTree.Base.Template<TValue, TBinaryTree> {
    }
  }
  interface Base<TValue> extends Base.Template<TValue> {}
}
interface BinarySearchTree<TValue>
  extends 
  BinarySearchTree.Template<TValue, BinarySearchTree<TValue>>, BinarySearchTree.Base.Template<TValue, BinarySearchTree<TValue>>,
  Fluent.Template<BinarySearchTree<TValue>>, Fluent.Base.Template<BinarySearchTree<TValue>> {
}
let BinarySearchTreeMixin = <TValue>() => new C.Mixin<
  C.Class<BinarySearchTree<TValue>>, 
  C.Class<BinaryTree.Base<TValue>>
>((SuperClass, enhanceThis) => {
  let BinarySearchTree = new C.Class<BinarySearchTree<TValue>>(
    function (this) {
      this[_.BinarySearchTree] = true;
      this[_.TValue] = U.placeholder();
    }
  );
  BinarySearchTree.prototype.less = (a, b) => a < b;
  BinarySearchTree.prototype.newBinaryTree = function (this, value) {
    let tree = new C.Fn(SuperClass.prototype.newBinaryTree).apply(this, [value]) as BinarySearchTree<typeof value>;
    tree.less = U.placeholder(this.less);
    return tree;
  };
  BinarySearchTree.prototype.insert = function (this, value) {
    let insert: (tree: BinarySearchTree<TValue>) => [insertedTree: typeof tree][0];
    insert = U.define(f => (tree, insert = f()) => {
      if (this.less(value, tree[_0.value])) {
        if (tree[_0.left]) {
          return insert(tree[_0.left]!);
        } else {
          let left = tree.newBinaryTree(value) as BinarySearchTree<TValue>;
          tree.setLeft(left);
          return left;
        }
      } else if (this.less(tree[_0.value], value)) {
        if (tree[_0.right]) {
          return insert(tree[_0.right]!);
        } else {
          let right = tree.newBinaryTree(value) as BinarySearchTree<TValue>;
          tree.setRight(right);
          return right;
        }
      }
      tree.setValue(value);
      return tree;
    });
    insert = tree => {
      let insert: (tree: BinarySearchTree<TValue>, cont?: U.Trampoline.Cont<BinarySearchTree<TValue>>) => BinarySearchTree<TValue>;
      insert = U.trampoline_((insert, tree, cont = insertedTree => insertedTree) => {
        if (this.less(value, tree[_0.value])) {
          if (tree[_0.left]) {
            return insert(tree[_0.left]!, cont);
          } else {
            let left = tree.newBinaryTree(value) as BinarySearchTree<TValue>;
            tree.setLeft(left);
            return cont(left);
          }
        } else if (this.less(tree[_0.value], value)) {
          if (tree[_0.right]) {
            return insert(tree[_0.right]!, cont);
          } else {
            let right = tree.newBinaryTree(value) as BinarySearchTree<TValue>;
            tree.setRight(right);
            return cont(right);
          }
        }
        tree.setValue(value);
        return cont(tree);
      });
      return insert(tree);
    };
    return insert(this);
  };
  BinarySearchTree.prototype.find = function (this, value) {
    let find: (tree: BinarySearchTree<TValue>) => BinarySearchTree<TValue> | null;
    find = U.define(f => (tree, find = f()) => {
      if (this.less(value, tree[_0.value])) {
        if (tree[_0.left]) {
          return find(tree[_0.left]!);
        }
      } else if (this.less(tree[_0.value], value)) {
        if (tree[_0.right]) {
          return find(tree[_0.right]!);
        }
      } else {
        return tree;
      }
      return null;
    });
    find = U.trampoline_((find, tree) => {
      if (this.less(value, tree[_0.value])) {
        if (tree[_0.left]) {
          return find(tree[_0.left]!);
        }
      } else if (this.less(tree[_0.value], value)) {
        if (tree[_0.right]) {
          return find(tree[_0.right]!);
        }
      } else {
        return tree;
      }
      return null;
    });
    return find(this);
  };
  BinarySearchTree.prototype.findClosest = function (this, value) {
    let findClosest: (tree: BinarySearchTree<TValue>) => BinarySearchTree<TValue>;
    findClosest = U.define(f => (tree, findClosest = f()) => {
      if (this.less(value, tree[_0.value])) {
        if (tree[_0.left]) {
          return findClosest(tree[_0.left]!);
        }
      } else if (this.less(tree[_0.value], value)) {
        if (tree[_0.right]) {
          return findClosest(tree[_0.right]!);
        }
      }
      return tree;
    });
    return findClosest(this);
  };
  BinarySearchTree.prototype.min = function (this) {
    return this.inorderMin();
  };
  BinarySearchTree.prototype.max = function (this) {
    return this.inorderMax();
  };
  BinarySearchTree.prototype.successor = function (this) {
    return this.inorderSuccessor();
  };
  BinarySearchTree.prototype.predecessor = function (this) {
    return this.inorderPredecessor();
  };
  BinarySearchTree.prototype.remove = function (this, value) {
    let tree = this.find(value);
    if (tree) {
      if (!tree[_0.left]) {
        tree.transplant(tree[_0.right]);
      } else if (!tree[_0.right]) {
        tree.transplant(tree[_0.left]!);
      } else {
        let successor = tree[_0.right]!.min();
        if (successor[_0.parent] !== tree) {
          // successor is detached since successor.parent cannot be null
          successor.transplant(successor[_0.right]);
          successor.setRight(tree[_0.right]!);
        }
        successor.setLeft(tree[_0.left]!);
        tree.transplant(successor);
      }
      if (tree[_0.parent]) {
        tree.setLeft(null);
        tree.setRight(null);
      }
      return tree;
    }
    return null;
  };
  BinarySearchTree.prototype.validateBST = function (this, method = 'efficient_lowerUpperLimits') {
    let naiveValidate: (tree: BinarySearchTree<TValue> | null) => T.Bool;
    naiveValidate = tree => {
      let validate: (tree: BinarySearchTree<TValue> | null) => T.Bool;
      validate = U.define(f => (tree, validate = f()) => {
        if (tree) {
          if (valid(tree[_0.left], tree[_0.value], true) && valid(tree[_0.right], tree[_0.value], false)) {
            return validate(tree[_0.left]) && validate(tree[_0.right]);
          }
          return false;
        }
        return true;
      });
      validate = tree => {
        let validate: (tree: BinarySearchTree<TValue> | null, cont?: U.Trampoline.Cont<T.Bool>) => T.Bool;
        validate = U.trampoline_((validate, tree, cont = isValid => isValid) => {
          if (tree) {
            if (valid(tree[_0.left], tree[_0.value], true) && valid(tree[_0.right], tree[_0.value], false)) {
              return (
                validate(tree[_0.left], leftIsValid => (
                  validate(tree[_0.right], rightIsValid => (
                    cont(leftIsValid && rightIsValid)
                  ))
                ))
              );
            }
            return cont(false);
          }
          return cont(true);
        });
        return validate(tree);
      };
      let valid: (tree: BinarySearchTree<TValue> | null, value: TValue, isLessThan: T.Bool) => T.Bool;
      valid = U.define(f => (tree, value, isLessThan, valid = f()) => {
        if (tree) {
          if (isLessThan) {
            if (!this.less(tree[_0.value], value)) {
              return false;
            }
          } else {
            if (this.less(tree[_0.value], value)) {
              return false;
            }
          }
          return valid(tree[_0.left], value, isLessThan) && valid(tree[_0.right], value, isLessThan);
        }
        return true;
      });
      valid = (tree, value, isLessThan) => {
        let valid: (tree: BinarySearchTree<TValue> | null, value: TValue, isLessThan: T.Bool, cont?: U.Trampoline.Cont<T.Bool>) => T.Bool;
        valid = U.trampoline_((valid, tree, value, isLessThan, cont = isValid => isValid) => {
          if (tree) {
            if (isLessThan) {
              if (!this.less(tree[_0.value], value)) {
                return cont(false);
              }
            } else {
              if (this.less(tree[_0.value], value)) {
                return cont(false);
              }
            }
            return (
              valid(tree[_0.left], value, isLessThan, leftIsValid => (
                valid(tree[_0.right], value, isLessThan, rightIsValid => (
                  cont(leftIsValid && rightIsValid)
                ))
              ))
            );
          }
          return cont(true);
        });
        return valid(tree, value, isLessThan);
      };
      return validate(tree);
    };
    let efficientValidate_lowerUpperLimits: (tree: BinarySearchTree<TValue> | null) => T.Bool;
    efficientValidate_lowerUpperLimits = tree => {
      let validate: (tree: BinarySearchTree<TValue> | null, low?: TValue, high?: TValue) => T.Bool;
      validate = U.define(f => (tree, low, high, validate = f()) => {
        if (tree) {
          if (typeof low !== 'undefined' && !this.less(low, tree[_0.value])) {
            return false;
          }
          if (typeof high !== 'undefined' && this.less(high, tree[_0.value])) {
            return false;
          }
          return validate(tree[_0.left], low, tree[_0.value]) && validate(tree[_0.right], tree[_0.value], high);
        }
        return true;
      });
      validate = (tree, low, high) => {
        let validate: (tree: BinarySearchTree<TValue> | null, low?: TValue, high?: TValue, cont?: U.Trampoline.Cont<T.Bool>) => T.Bool;
        validate = U.trampoline_((validate, tree, low, high, cont = isValid => isValid) => {
          if (tree) {
            if (typeof low !== 'undefined' && !this.less(low, tree[_0.value])) {
              return cont(false);
            }
            if (typeof high !== 'undefined' && this.less(high, tree[_0.value])) {
              return cont(false);
            }
            return (
              validate(tree[_0.left], low, tree[_0.value], leftIsValid => (
                validate(tree[_0.right], tree[_0.value], high, rightIsValid => (
                  cont(leftIsValid && rightIsValid)
                ))
              ))
            );
          }
          return cont(true);
        });
        return validate(tree, low, high);
      };
      return validate(tree);;
    };
    let efficientValidate_inorderTraverse: (tree: BinarySearchTree<TValue> | null) => T.Bool;
    efficientValidate_inorderTraverse = tree => {
      let validate: (tree: BinarySearchTree<TValue> | null) => T.Bool;
      validate = U.define(f => (tree, validate = f()) => {
        if (tree) {
          let prev: BinarySearchTree<TValue> | null = null;
          let isInvalid = (
            tree.inorderTraverse_(tree => {
              let doBreak = false;
              if (prev) {
                if (!this.less(prev[_0.value], tree[_0.value])) {
                  doBreak = true;
                }
              }
              prev = tree;
              return doBreak;
            })
          );
          return !isInvalid;
        }
        return true;
      });
      return validate(tree);
    };
    if (method === 'naive') return naiveValidate(this);
    if (method === 'efficient_lowerUpperLimits') return efficientValidate_lowerUpperLimits(this);
    if (method === 'efficient_inorderTraverse') return efficientValidate_inorderTraverse(this);
    return naiveValidate(this);
  };
  BinarySearchTree.prototype.equal = function (this, another) {
    return this.inorderEqual(another) && this.preorderEqual(another) && this.postorderEqual(another);
  };
  BinarySearchTree.prototype.inorderEqual = function (this, another) {
    let inorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool = (
      () => true
    );
    inorderEqual = U.apply(inorderEqual)(inorderEqual => (tree0, tree1) => {
      let nextInorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool;
      nextInorderEqual = (tree0, tree1) => (
        tree0.compare(tree1, tree => tree.inorderMin(), tree => tree.inorderSuccessor(), shallowEqual)
      );
      return inorderEqual(tree0, tree1) && nextInorderEqual(tree0, tree1);
    });
    inorderEqual = U.apply(inorderEqual)(inorderEqual => (tree0, tree1) => {
      let nextInorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool;
      nextInorderEqual = (tree0, tree1) => (
        tree0.compare(tree1, tree => tree.inorderMax(), tree => tree.inorderPredecessor(), shallowEqual)
      );
      return inorderEqual(tree0, tree1) && nextInorderEqual(tree0, tree1);
    });
    return inorderEqual(this, another);
  };
  BinarySearchTree.prototype.preorderEqual = function (this, another) {
    let preorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool = (
      () => true
    );
    preorderEqual = U.apply(preorderEqual)(preorderEqual => (tree0, tree1) => {
      let nextPreorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool;
      nextPreorderEqual = (tree0, tree1) => (
        tree0.compare(tree1, tree => tree.preorderMin(), tree => tree.preorderSuccessor(), shallowEqual)
      );
      return preorderEqual(tree0, tree1) && nextPreorderEqual(tree0, tree1);
    });
    preorderEqual = U.apply(preorderEqual)(preorderEqual => (tree0, tree1) => {
      let nextPreorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool;
      nextPreorderEqual = (tree0, tree1) => (
        tree0.compare(tree1, tree => tree.preorderMax(), tree => tree.preorderPredecessor(), shallowEqual)
      );
      return preorderEqual(tree0, tree1) && nextPreorderEqual(tree0, tree1);
    });
    return preorderEqual(this, another);
  };
  BinarySearchTree.prototype.postorderEqual = function (this, another) {
    let postorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool = (
      () => true
    );
    postorderEqual = U.apply(postorderEqual)(postorderEqual => (tree0, tree1) => {
      let nextPostorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool;
      nextPostorderEqual = (tree0, tree1) => (
        tree0.compare(tree1, tree => tree.postorderMin(), tree => tree.postorderSuccessor(), shallowEqual)
      );
      return postorderEqual(tree0, tree1) && nextPostorderEqual(tree0, tree1);
    });
    postorderEqual = U.apply(postorderEqual)(postorderEqual => (tree0, tree1) => {
      let nextPostorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool;
      nextPostorderEqual = (tree0, tree1) => (
        tree0.compare(tree1, tree => tree.postorderMax(), tree => tree.postorderPredecessor(), shallowEqual)
      );
      return postorderEqual(tree0, tree1) && nextPostorderEqual(tree0, tree1);
    });
    return postorderEqual(this, another);
  };
  BinarySearchTree.prototype.compare = function (this, another, begin, next, compare) {
    let deepCompare: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool;
    deepCompare = (tree0, tree1) => {
      let isEqual = true;
      let iterTree0: BinarySearchTree<TValue> | null = begin(tree0);
      let iterTree1: BinarySearchTree<TValue> | null = begin(tree1);
      while (iterTree0 && iterTree1) {
        if (!compare(iterTree0, iterTree1)) {
          isEqual = false;
          break;
        }
        iterTree0 = next(iterTree0);
        iterTree1 = next(iterTree1)
      }
      if (isEqual && (iterTree0 || iterTree1)) {
        isEqual = false;
      }
      return isEqual;
    };
    return deepCompare(this, another);
  };
  BinarySearchTree.prototype.shallowEqual = function (this, another) {
    return shallowEqual(this, another);
  };
  let shallowEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool = (
    (tree0, tree1) => {
      return (
        new Vector([tree0.less, tree1.less])
          .reduceL<T.Bool>((isEqual, less) => (
            isEqual && (!(less(tree0[_0.value], tree1[_0.value]) || less(tree1[_0.value], tree0[_0.value])))
          ), true)
      );
    }
  );
  return BinarySearchTree;
});
let BinarySearchTree = (function (): BinarySearchTree.Constructor & BinarySearchTree.Static {
  let BinarySearchTree: BinarySearchTree.Constructor;
  BinarySearchTree = <TValue>() => (function () {
    let BinarySearchTree: C.Class<BinarySearchTree<TValue>> & C.Class<{}, [value: TValue]>;
    let BinaryTreeBase = BinaryTree.Base<TValue>();
    BinaryTreeBase.prototype.newBinaryTree = value => new (BinarySearchTreeAlias<typeof value>())(value);
    BinarySearchTree = (
      C.mix(BinaryTreeBase)
      .with(
        NAryTreeMixin, BinaryTreeMixin<TValue>(), BinarySearchTreeMixin<TValue>(), 
        FluentMixin,
      )
      .Class()
    );
    return BinarySearchTree;
  })();
  return P.Object.assign(BinarySearchTree, {

  });
})();
let BinarySearchTreeAlias = BinarySearchTree;

export {BinarySearchTree, BinarySearchTreeMixin, BinarySearchTreeSymbols}