import {Class} from 'lib/Common/Class'
import {define, pick, create_, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {BinaryTree} from 'lib/DataStructure/BinaryTree'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {listMethods} from 'lib/DataStructure/Util/Common'

const SymbolBinarySearchTree = Symbol('BinarySearchTree<TValue>');
const SymbolTValue = Symbol('TValue');

declare namespace BinarySearchTree {
  interface Class<TValue> extends BinaryTree.Class<TValue> {
    [SymbolBinarySearchTree]: undefined;
    [SymbolTValue]: TValue;
  }
  interface Template<TValue, TBinarySearchTree extends BinarySearchTree.Class<TValue>> 
  extends
  BinarySearchTree.Class<TValue>, Fields.Template<TValue, TBinarySearchTree>, Methods.Template<TValue, TBinarySearchTree>,
  BinaryTree.Template<TValue, TBinarySearchTree>
  {}

  namespace Fields {
    interface Template<TValue, TBinarySearchTree extends BinarySearchTree.Class<TValue>> {
      less: StrictWeakOrdering<TValue>;
    }
  }

  namespace Methods {
    interface Template<TValue, TBinarySearchTree extends BinarySearchTree.Class<TValue>> {
      insert: (this: TBinarySearchTree, value: TValue) => [insertedTree: TBinarySearchTree][0];
      remove: (this: TBinarySearchTree, value: TValue) => [removedTree: TBinarySearchTree | null][0];
      find: (this: TBinarySearchTree, value: TValue) => [subtree: TBinarySearchTree | null][0];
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
  }

  interface Constructor {
    <TValue = any>(less?: StrictWeakOrdering<TValue>): Class.Constructor<BinarySearchTree<TValue>, [value: TValue]>
  }
}
interface BinarySearchTree<TValue> extends BinarySearchTree.Template<TValue, BinarySearchTree<TValue>>, Fluent.Template<BinarySearchTree<TValue>> {}
let methods = listMethods<BinarySearchTree<any>>()(
  'insert',
  'find',
  'min',
  'max',
  'successor',
  'predecessor',
  'remove',
  'validateBST',
  'equal',
  'inorderEqual',
  'preorderEqual',
  'postorderEqual',
  'compare',
  'shallowEqual',
);
let BinarySearchTree = (function (): BinarySearchTree.Constructor {
  let BinarySearchTree = <TValue = any>(less: StrictWeakOrdering<TValue> = (a, b) => a < b) => (
    (function (BinaryTree) {
      let BinarySearchTree = Class.extend_({BinaryTree})(_ => (
        Class.create(function (this: BinarySearchTree<TValue>, value: TValue) {
          (new (Fn(_.BinaryTree))).apply(this, [value]);
          this.less = less;
        }, prototype => pick(prototype, ...methods))
      ));
      BinarySearchTree.prototype.insert = function (this, value) {
        let insert: (tree: BinarySearchTree<TValue>) => [insertedTree: typeof tree][0];
        insert = define(f => (tree, insert = f()) => {
          if (less(value, tree.value)) {
            if (tree.left) {
              return insert(tree.left);
            } else {
              let left = tree.newBinaryTree(value);
              tree.setLeft(left);
              return left;
            }
          } else if (less(tree.value, value)) {
            if (tree.right) {
              return insert(tree.right);
            } else {
              let right = tree.newBinaryTree(value);
              tree.setRight(right);
              return right;
            }
          }
          tree.setValue(value);
          //tree.value = value;
          return tree;
        });
        insert = tree => {
          let insert: (tree: BinarySearchTree<TValue>, cont?: Trampoline.Cont<BinarySearchTree<TValue>>) => BinarySearchTree<TValue>;
          insert = trampoline_((insert, tree, cont = insertedTree => insertedTree) => {
            if (less(value, tree.value)) {
              if (tree.left) {
                return insert(tree.left, cont);
              } else {
                let left = tree.newBinaryTree(value);
                tree.setLeft(left);
                return cont(left);
              }
            } else if (less(tree.value, value)) {
              if (tree.right) {
                return insert(tree.right, cont);
              } else {
                let right = tree.newBinaryTree(value);
                tree.setRight(right);
                return cont(right);
              }
            }
            tree.setValue(value);
            //tree.value = value;
            return cont(tree);
          });
          return insert(tree);
        };
        return insert(this);
      };
      BinarySearchTree.prototype.find = function (this, value) {
        let find: (tree: BinarySearchTree<TValue>) => BinarySearchTree<TValue> | null;
        find = define(f => (tree, find = f()) => {
          if (less(value, tree.value)) {
            if (tree.left) {
              return find(tree.left);
            }
          } else if (less(tree.value, value)) {
            if (tree.right) {
              return find(tree.right);
            }
          } else {
            return tree;
          }
          return null;
        });
        find = trampoline_((find, tree) => {
          if (less(value, tree.value)) {
            if (tree.left) {
              return find(tree.left);
            }
          } else if (less(tree.value, value)) {
            if (tree.right) {
              return find(tree.right);
            }
          } else {
            return tree;
          }
          return null;
        });
        return find(this);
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
          if (!tree.left) {
            tree.transplant(tree.right);
          } else if (!tree.right) {
            tree.transplant(tree.left);
          } else {
            let successor = tree.right.min();
            if (successor.parent !== tree) {
              // successor is detached since successor.parent cannot be null
              successor.transplant(successor.right);
              successor.setRight(tree.right);
            }
            successor.setLeft(tree.left);
            tree.transplant(successor);
          }
          if (tree.parent) {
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
          validate = define(f => (tree, validate = f()) => {
            if (tree) {
              if (valid(tree.left, tree.value, true) && valid(tree.right, tree.value, false)) {
                return validate(tree.left) && validate(tree.right);
              }
              return false;
            }
            return true;
          });
          validate = tree => {
            let validate: (tree: BinarySearchTree<TValue> | null, cont?: Trampoline.Cont<T.Bool>) => T.Bool;
            validate = trampoline_((validate, tree, cont = isValid => isValid) => {
              if (tree) {
                if (valid(tree.left, tree.value, true) && valid(tree.right, tree.value, false)) {
                  return (
                    validate(tree.left, leftIsValid => (
                      validate(tree.right, rightIsValid => (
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
          valid = define(f => (tree, value, isLessThan, valid = f()) => {
            if (tree) {
              if (isLessThan) {
                if (!less(tree.value, value)) {
                  return false;
                }
              } else {
                if (less(tree.value, value)) {
                  return false;
                }
              }
              return valid(tree.left, value, isLessThan) && valid(tree.right, value, isLessThan);
            }
            return true;
          });
          valid = (tree, value, isLessThan) => {
            let valid: (tree: BinarySearchTree<TValue> | null, value: TValue, isLessThan: T.Bool, cont?: Trampoline.Cont<T.Bool>) => T.Bool;
            valid = trampoline_((valid, tree, value, isLessThan, cont = isValid => isValid) => {
              if (tree) {
                if (isLessThan) {
                  if (!less(tree.value, value)) {
                    return cont(false);
                  }
                } else {
                  if (less(tree.value, value)) {
                    return cont(false);
                  }
                }
                return (
                  valid(tree.left, value, isLessThan, leftIsValid => (
                    valid(tree.right, value, isLessThan, rightIsValid => (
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
          validate = define(f => (tree, low, high, validate = f()) => {
            if (tree) {
              if (typeof low !== 'undefined' && !less(low, tree.value)) {
                return false;
              }
              if (typeof high !== 'undefined' && less(high, tree.value)) {
                return false;
              }
              return validate(tree.left, low, tree.value) && validate(tree.right, tree.value, high);
            }
            return true;
          });
          validate = (tree, low, high) => {
            let validate: (tree: BinarySearchTree<TValue> | null, low?: TValue, high?: TValue, cont?: Trampoline.Cont<T.Bool>) => T.Bool;
            validate = trampoline_((validate, tree, low, high, cont = isValid => isValid) => {
              if (tree) {
                if (typeof low !== 'undefined' && !less(low, tree.value)) {
                  return cont(false);
                }
                if (typeof high !== 'undefined' && less(high, tree.value)) {
                  return cont(false);
                }
                return (
                  validate(tree.left, low, tree.value, leftIsValid => (
                    validate(tree.right, tree.value, high, rightIsValid => (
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
          validate = define(f => (tree, validate = f()) => {
            if (tree) {
              let prev: BinarySearchTree<TValue> | null = null;
              let isInvalid = (
                tree.inorderTraverse_(tree => {
                  let doBreak = false;
                  if (prev) {
                    if (!less(prev.value, tree.value)) {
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
      BinarySearchTree.prototype.newBinaryTree = function (this, value) {
        return new BinarySearchTree(value);
      };
      BinarySearchTree.prototype.equal = function (this, another) {
        return this.inorderEqual(another) && this.preorderEqual(another) && this.postorderEqual(another);
      };
      BinarySearchTree.prototype.inorderEqual = function (this, another) {
        let inorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool = (
          () => true
        );
        inorderEqual = apply(inorderEqual)(inorderEqual => (tree0, tree1) => {
          let nextInorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool;
          nextInorderEqual = (tree0, tree1) => (
            tree0.compare(tree1, tree => tree.inorderMin(), tree => tree.inorderSuccessor(), shallowEqual)
          );
          return inorderEqual(tree0, tree1) && nextInorderEqual(tree0, tree1);
        });
        inorderEqual = apply(inorderEqual)(inorderEqual => (tree0, tree1) => {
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
        preorderEqual = apply(preorderEqual)(preorderEqual => (tree0, tree1) => {
          let nextPreorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool;
          nextPreorderEqual = (tree0, tree1) => (
            tree0.compare(tree1, tree => tree.preorderMin(), tree => tree.preorderSuccessor(), shallowEqual)
          );
          return preorderEqual(tree0, tree1) && nextPreorderEqual(tree0, tree1);
        });
        preorderEqual = apply(preorderEqual)(preorderEqual => (tree0, tree1) => {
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
        postorderEqual = apply(postorderEqual)(postorderEqual => (tree0, tree1) => {
          let nextPostorderEqual: (tree0: BinarySearchTree<TValue>, tree1: BinarySearchTree<TValue>) => T.Bool;
          nextPostorderEqual = (tree0, tree1) => (
            tree0.compare(tree1, tree => tree.postorderMin(), tree => tree.postorderSuccessor(), shallowEqual)
          );
          return postorderEqual(tree0, tree1) && nextPostorderEqual(tree0, tree1);
        });
        postorderEqual = apply(postorderEqual)(postorderEqual => (tree0, tree1) => {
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
        (tree0, tree1) => !(less(tree0.value, tree1.value) || less(tree1.value, tree0.value))
      );
      return BinarySearchTree;
    })(BinaryTree<TValue>())
  );
  return BinarySearchTree;
})();

export {BinarySearchTree}