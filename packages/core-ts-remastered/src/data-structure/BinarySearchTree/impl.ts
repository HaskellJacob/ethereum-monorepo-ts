import * as T from 'lib/type'
import * as TG from 'lib/type-guard'
import * as $ from 'lib/$'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {BinaryTree, BinaryTreeMixin, BinaryTreeMixinPlus} from 'lib/data-structure/BinaryTree/impl'
import {Array} from 'lib/data-structure/Array/impl'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface BinarySearchTreeInternalKeys {
  readonly BinarySearchTree: unique symbol;
  readonly less: unique symbol;
  readonly setNewlyInserted: unique symbol;
}
const BinarySearchTreeInternalKeys = {
  BinarySearchTree: Symbol(),
  less: Symbol(),
  setNewlyInserted: Symbol(),
} as BinarySearchTreeInternalKeys;
let _ = BinarySearchTreeInternalKeys;

declare namespace BinarySearchTree {
  type HKT<BinarySearchTree extends NAryTree.Kind, T0> = NAryTree.HKT<BinarySearchTree, T0>;

  interface Template<
    BinarySearchTree extends NAryTree.Kind,
    T0
  > extends
  BinarySearchTree.Template.Super<BinarySearchTree, T0>,
  BinarySearchTree.Template.Mixin<BinarySearchTree, T0> {}

  namespace Template {
    interface Mixin<
      BinarySearchTree extends NAryTree.Kind,
      T0
    > {
      [_.BinarySearchTree]: true;
      [_.less]: $.StrictWeakOrdering<T0>;
      [_.setNewlyInserted]: (tree: HKT<BinarySearchTree, T0> | null) => void;
      BinarySearchTree: (
        CallMethod<
          <TKey extends keyof Mixin<BinarySearchTree, T0>>(key: TKey) => Mixin<BinarySearchTree, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<BinarySearchTree, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<BinarySearchTree, T0>}
      );
      newNAryTree: (value: T0) => HKT<BinarySearchTree, T0>;
      clone: () => HKT<BinarySearchTree, T0>;
      less: () => $.StrictWeakOrdering<T0>;
      setLess: (less: $.StrictWeakOrdering<T0>) => void;
      valueWiseLess: this['less'];
      valueWiseEqual: this['less'];
      insert: (value: T0) => [insertedTree: HKT<BinarySearchTree, T0>][0];
      remove: (value: T0) => [removedTree: HKT<BinarySearchTree, T0> | null][0];
      find: (value: T0) => [subtree: HKT<BinarySearchTree, T0> | null][0];
      findClosest: (value: T0) => [subtree: HKT<BinarySearchTree, T0>][0];
      min: () => HKT<BinarySearchTree, T0>;
      max: () => HKT<BinarySearchTree, T0>;
      successor: () => HKT<BinarySearchTree, T0> | null;
      predecessor: () => HKT<BinarySearchTree, T0> | null;
      validateBST: (method?: 'naive' | 'efficient_lowerUpperLimits' | 'efficient_inorderTraverse') => [isValid: T.Bool][0];
      equal: (another: HKT<BinarySearchTree, T0>) => T.Bool;
      inorderEqual: (another: HKT<BinarySearchTree, T0>) => T.Bool;
      preorderEqual: (another: HKT<BinarySearchTree, T0>) => T.Bool;
      postorderEqual: (another: HKT<BinarySearchTree, T0>) => T.Bool;
      shallowEqual: (another: HKT<BinarySearchTree, T0>) => T.Bool;
      compare: (
        (another: HKT<BinarySearchTree, T0>, 
          begin: (tree: HKT<BinarySearchTree, T0>) => HKT<BinarySearchTree, T0>,
          next: (tree: HKT<BinarySearchTree, T0>) => HKT<BinarySearchTree, T0> | null,
          compare: (tree0: HKT<BinarySearchTree, T0>, tree1: HKT<BinarySearchTree, T0>) => T.Bool) => 
        T.Bool
      );
      findInsertionRange: () => $.Range<T0>;
      isNewlyInserted: () => T.Bool;
    }

    interface Super<
      BinarySearchTree extends NAryTree.Kind,
      T0
    > extends
    BinaryTree.Template<BinarySearchTree, T0> {}

    interface MixinPlus<
      BinarySearchTree extends NAryTree.Kind,
      T0
    > extends
    NAryTree.Template.Mixin<BinarySearchTree, T0>,
    BinaryTree.Template.Mixin<BinarySearchTree, T0>,
    BinarySearchTree.Template.Mixin<BinarySearchTree, T0> {}
  }

  namespace HKT {
    interface Static<
      BinarySearchTree extends NAryTree.Kind,
      T0
    > {
      static: HKT.Static<BinarySearchTree, T0>;
      ES6: HKT.Static<BinarySearchTree, T0> & {
        new <T0>(value: T0): HKT<BinarySearchTree, T0>;
        <T0>(value: T0): void;
      };
      clone: () => Static<BinarySearchTree, T0>['ES6'];
      is: (target: T.Any) => target is HKT<BinarySearchTree, T.Any>;
      hof: BinarySearchTree.HigherOrderFunctions;
      getNewlyInserted: () => HKT<BinarySearchTree, T0> | null;
    }
    interface Constructor<
      BinarySearchTree extends NAryTree.Kind
    > extends HKT.Static<BinarySearchTree, T.Any> {
      <T0>(): 
      $.Class<HKT<BinarySearchTree, T0>, [value: T0]> &
      HKT.Static<BinarySearchTree, T0>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'BinarySearchTree', T.Any> {}
  interface Constructor extends HKT.Constructor<'BinarySearchTree'> {}
  interface Class extends Constructor {
    /*
    Super: 
      <BinarySearchTree extends NAryTree.Kind, T0>() => 
      $.Class<BinarySearchTree.Template.Super<BinarySearchTree, T0>, [value: T0]>;
    */
  }
}

let BinarySearchTreeMixin = (
  <BinarySearchTree extends NAryTree.Kind, T0>() =>
  new $.Mixin<BinarySearchTree.Template.Mixin<BinarySearchTree, T0>, BinarySearchTree.Template.Super<BinarySearchTree, T0>>(
    new $.Class(function (this) {
      this[_.BinarySearchTree] = true;
      //this[_.less] = (a, b) => a < b;
      (this as HKT<'BinarySearchTree', T0>)[_.setNewlyInserted](this as HKT<'BinarySearchTree', T0>);
    }),
    BinarySearchTree => {
      BinarySearchTree.prototype.BinarySearchTree = callMethod(BinarySearchTree, _) as typeof BinarySearchTree['prototype']['BinarySearchTree'];

      let Static = BinarySearchTree.prototype.BinarySearchTree.static;
      Static = BinarySearchTree.prototype.BinarySearchTree.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<BinarySearchTree, T.Any> => 
        target !== undefined && target !== null && target[_.BinarySearchTree] === true
      );
      
      let Range = $.Range<T0>();
      Range.static.lt = (value0, value1) => {
        return BinarySearchTree.prototype.less()(value0, value1);
      };
      Range.static.add = (value0: T.Any, value1: T.Any) => {
        return value0 + value1;
      };

      BinarySearchTree.prototype.new = function (this: HKT<'BinarySearchTree', T0>, value) {
        return newNAryTree(this, value) as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTree.prototype.newNAryTree = function (this: HKT<'BinarySearchTree', T0>, value: T0) {
        let tree = this.BinaryTree()('newNAryTree')(value);
        tree.setLess(this.BinarySearchTree('_')('less'));
        //this[_.setNewlyInserted](tree);
        return tree as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTree.prototype.clone = function (this: HKT<'BinarySearchTree', T0>) {
        return this.BinaryTree()('clone')() as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTree.prototype[_.less] = (a, b) => a < b;
      BinarySearchTree.prototype.less = function (this: HKT<'BinarySearchTree', T0>) {
        return this[_.less];
      };
      BinarySearchTree.prototype.setLess = function (this: HKT<'BinarySearchTree', T0>, less) {
        if (this.BinaryTree('_')('left') || this.BinaryTree('_')('right')) {
          // rebuild tree
          throw new Error();
        }
        this[_.less] = less;
      };
      BinarySearchTree.prototype.valueWiseLess = BinarySearchTree.prototype.less;
      BinarySearchTree.prototype.valueWiseEqual = function (this: HKT<'BinarySearchTree', T0>) {
        return (a, b) => !(this.less()(a, b) || this.less()(b, a));
      }
      BinarySearchTree.prototype.insert = function (this: HKT<'BinarySearchTree', T0>, value) {
        let insert: (tree: HKT<'BinarySearchTree', T0>) => [insertedTree: typeof tree][0];
        insert = $.Y(insert => (tree) => {
          let pointer: HKT<'BinarySearchTree', T0> | null = null;
          if (this.less()(value, tree.BinaryTree('_')('value'))) {
            if (pointer = tree.BinaryTree('_')('left')) {
              return insert(pointer);
            } else {
              let left = tree.newNAryTree(value) as HKT<'BinarySearchTree', T0>;
              tree.setLeft(left);
              return left;
            }
          } else if (this.less()(tree.BinaryTree('_')('value'), value)) {
            if (pointer = tree.BinaryTree('_')('right')) {
              return insert(pointer);
            } else {
              let right = tree.newNAryTree(value) as HKT<'BinarySearchTree', T0>;
              tree.setRight(right);
              return right;
            }
          }
          tree.setValue(value);
          return tree;
        });
        insert = tree => {
          let insert: (tree: HKT<'BinarySearchTree', T0>, cont?: $.Y.Cont<[insertedTree: HKT<'BinarySearchTree', T0>][0]>) => HKT<'BinarySearchTree', T0>;
          insert = $.Y.trampoline(
            $.Y.Gen_cps((insert, [tree, cont = (_ => _) as $.Y.Cont<[insertedTree: HKT<'BinarySearchTree', T0>][0]>]) => {
              let pointer: HKT<'BinarySearchTree', T0> | null = null;
              if (this.less()(value, tree.BinaryTree('_')('value'))) {
                if (pointer = tree.BinaryTree('_')('left')) {
                  return 0 ||
                  insert(pointer, cont);
                } else {
                  let left = tree.newNAryTree(value) as HKT<'BinarySearchTree', T0>;
                  tree.setLeft(left);
                  return 0 ||
                  cont(left);
                }
              } else if (this.less()(tree.BinaryTree('_')('value'), value)) {
                if (pointer = tree.BinaryTree('_')('right')) {
                  return 0 ||
                  insert(pointer, cont);
                } else {
                  let right = tree.newNAryTree(value) as HKT<'BinarySearchTree', T0>;
                  tree.setRight(right);
                  return 0 ||
                  cont(right);
                }
              }
              tree.setValue(value);
              return 0 ||
              cont(tree);
            })
          );
          return insert(tree);
        };
        this[_.setNewlyInserted](null);
        return insert(this) as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTree.prototype.find = function (this: HKT<'BinarySearchTree', T0>, value) {
        let find: (tree: HKT<'BinarySearchTree', T0>) => HKT<'BinarySearchTree', T0> | null;
        find = $.Y(find => (tree) => {
          let pointer: HKT<'BinarySearchTree', T0> | null = null;
          if (this.less()(value, tree.BinaryTree('_')('value'))) {
            if (pointer = tree.BinaryTree('_')('left')) {
              return find(pointer);
            }
          } else if (this.less()(tree.BinaryTree('_')('value'), value)) {
            if (pointer = tree.BinaryTree('_')('right')) {
              return find(pointer);
            }
          } else {
            return tree;
          }
          return null;
        });
        find = $.Y.trampoline(
          $.Y.Gen_tailrec((find, [tree]) => {
            let pointer: HKT<'BinarySearchTree', T0> | null = null;
            if (this.less()(value, tree.BinaryTree('_')('value'))) {
              if (pointer = tree.BinaryTree('_')('left')) {
                return find(pointer);
              }
            } else if (this.less()(tree.BinaryTree('_')('value'), value)) {
              if (pointer = tree.BinaryTree('_')('right')) {
                return find(pointer);
              }
            } else {
              return tree;
            }
            return null;
          })
        );
        return find(this) as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTree.prototype.findClosest = function (this: HKT<'BinarySearchTree', T0>, value) {
        let findClosest: (tree: HKT<'BinarySearchTree', T0>) => HKT<'BinarySearchTree', T0>;
        findClosest = $.Y(findClosest => (tree) => {
          let pointer: HKT<'BinarySearchTree', T0> | null = null;
          if (this.less()(value, tree.BinaryTree('_')('value'))) {
            if (pointer = tree.BinaryTree('_')('left')) {
              return findClosest(pointer);
            }
          } else if (this.less()(tree.BinaryTree('_')('value'), value)) {
            if (pointer = tree.BinaryTree('_')('right')) {
              return findClosest(pointer);
            }
          }
          return tree;
        });
        return findClosest(this) as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTree.prototype.min = function (this: HKT<'BinarySearchTree', T0>) {
        return this.inorderMin() as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTree.prototype.max = function (this: HKT<'BinarySearchTree', T0>) {
        return this.inorderMax() as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTree.prototype.successor = function (this: HKT<'BinarySearchTree', T0>) {
        return this.inorderSuccessor() as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTree.prototype.predecessor = function (this: HKT<'BinarySearchTree', T0>) {
        return this.inorderPredecessor() as HKT<BinarySearchTree, T0>;
      };
      BinarySearchTree.prototype.remove = function (this: HKT<'BinarySearchTree', T0>, value) {
        let treeTransplantL: typeof tree = null;
        let treeTransplantR: typeof tree = null;
        let tree = this.find(value);
        if (tree) {
          let left: HKT<'BinarySearchTree', T0> | null = null;
          let right: HKT<'BinarySearchTree', T0> | null = null;
          if (!(left = tree.BinaryTree('_')('left'))) {
            treeTransplantL = tree.transplant(treeTransplantR = tree.BinaryTree('_')('right'));
          } else if (!(right = tree.BinaryTree('_')('right'))) {
            treeTransplantL = tree.transplant(treeTransplantR = left);
          } else {
            let successor = right.min();
            if (successor.BinaryTree('_')('parent') !== tree) {
              // successor is detached since successor.parent cannot be null
              successor.transplant(successor.BinaryTree('_')('right'));
              successor.setRight(right);
            }
            successor.setLeft(left);
            treeTransplantL = tree.transplant(treeTransplantR = successor);
          }
          if (tree.BinaryTree('_')('parent')) {
            tree.setLeft(null);
            tree.setRight(null);
          }
          if (tree === treeTransplantL)
            return treeTransplantR as HKT<BinarySearchTree, T0>;
          return tree as HKT<BinarySearchTree, T0>;
        }
        return null;
      };
      BinarySearchTree.prototype.validateBST = function (this: HKT<'BinarySearchTree', T0>, method = 'efficient_lowerUpperLimits') {
        let naiveValidate: (tree: HKT<'BinarySearchTree', T0> | null) => T.Bool;
        naiveValidate = tree => {
          let validate: (tree: HKT<'BinarySearchTree', T0> | null) => T.Bool;
          validate = $.Y(validate => (tree) => {
            if (tree) {
              if (
                valid(tree.BinaryTree('_')('left'), tree.BinaryTree('_')('value'), true) && 
                valid(tree.BinaryTree('_')('right'), tree.BinaryTree('_')('value'), false)
              ) {
                return validate(tree.BinaryTree('_')('left')) && validate(tree.BinaryTree('_')('right'));
              }
              return false;
            }
            return true;
          });
          validate = tree => {
            let validate: (tree: HKT<'BinarySearchTree', T0> | null, cont?: $.Y.Cont<[isValid: T.Bool][0]>) => T.Bool;
            validate = $.Y.trampoline(
              $.Y.Gen_cps((validate, [tree, cont = (_ => _) as $.Y.Cont<[isValid: T.Bool][0]>]) => {
                if (tree) {
                  if (
                    valid(tree.BinaryTree('_')('left'), tree.BinaryTree('_')('value'), true) && 
                    valid(tree.BinaryTree('_')('right'), tree.BinaryTree('_')('value'), false)
                  ) {
                    return 0 ||
                    validate(tree.BinaryTree('_')('left'), leftIsValid => (
                      validate(tree.BinaryTree('_')('right'), rightIsValid => (
                        cont(leftIsValid && rightIsValid)
                      ))
                    ));
                  }
                  return 0 ||
                  cont(false);
                }
                return 0 ||
                cont(true);
              })
            );
            return validate(tree);
          };
          let valid: (tree: HKT<'BinarySearchTree', T0> | null, value: T0, isLessThan: T.Bool) => T.Bool;
          valid = $.Y(valid => (tree, value, isLessThan) => {
            if (tree) {
              if (isLessThan) {
                if (!this.less()(tree.BinaryTree('_')('value'), value)) {
                  return 0 ||
                  false;
                }
              } else {
                if (this.less()(tree.BinaryTree('_')('value'), value)) {
                  return 0 ||
                  false;
                }
              }
              return 0 ||
              valid(tree.BinaryTree('_')('left'), value, isLessThan) && 
              valid(tree.BinaryTree('_')('right'), value, isLessThan);
            }
            return 0 ||
            true;
          });
          valid = (tree, value, isLessThan) => {
            let valid: (tree: HKT<'BinarySearchTree', T0> | null, value: T0, isLessThan: T.Bool, cont?: $.Y.Cont<[isValid: T.Bool][0]>) => T.Bool;
            valid = $.Y.trampoline(
              $.Y.Gen_cps((valid, [tree, value, isLessThan, cont = (_ => _) as $.Y.Cont<[isValid: T.Bool][0]>]) => {
                if (tree) {
                  if (isLessThan) {
                    if (!this.less()(tree.BinaryTree('_')('value'), value)) {
                      return 0 ||
                      cont(false);
                    }
                  } else {
                    if (this.less()(tree.BinaryTree('_')('value'), value)) {
                      return 0 ||
                      cont(false);
                    }
                  }
                  return 0 ||
                  valid(tree.BinaryTree('_')('left'), value, isLessThan, leftIsValid => (
                    valid(tree.BinaryTree('_')('right'), value, isLessThan, rightIsValid => (
                      cont(leftIsValid && rightIsValid)
                    ))
                  ));
                }
                return 0 ||
                cont(true);
              })
            );
            return valid(tree, value, isLessThan);
          };
          return validate(tree);
        };
        let efficientValidate_lowerUpperLimits: (tree: HKT<'BinarySearchTree', T0> | null) => T.Bool;
        efficientValidate_lowerUpperLimits = tree => {
          let validate: (tree: HKT<'BinarySearchTree', T0> | null, low?: T0, high?: T0) => T.Bool;
          validate = $.Y(validate => (tree, low, high) => {
            if (tree) {
              if (typeof low !== 'undefined' && !this.less()(low, tree.BinaryTree('_')('value'))) {
                return false;
              }
              if (typeof high !== 'undefined' && this.less()(high, tree.BinaryTree('_')('value'))) {
                return false;
              }
              return 0 ||
              validate(tree.BinaryTree('_')('left'), low, tree.BinaryTree('_')('value')) && 
              validate(tree.BinaryTree('_')('right'), tree.BinaryTree('_')('value'), high);
            }
            return true;
          });
          validate = (tree, low, high) => {
            let validate: (tree: HKT<'BinarySearchTree', T0> | null, low?: T0, high?: T0, cont?: $.Y.Cont<[isValid: T.Bool][0]>) => T.Bool;
            validate = $.Y.trampoline(
              $.Y.Gen_cps((validate, [tree, low, high, cont = (_ => _) as $.Y.Cont<[isValid: T.Bool][0]>]) => {
                if (tree) {
                  if (typeof low !== 'undefined' && !this.less()(low, tree.BinaryTree('_')('value'))) {
                    return 0 ||
                    cont(false);
                  }
                  if (typeof high !== 'undefined' && this.less()(high, tree.BinaryTree('_')('value'))) {
                    return 0 ||
                    cont(false);
                  }
                  return 0 ||
                  validate(tree.BinaryTree('_')('left'), low, tree.BinaryTree('_')('value'), leftIsValid => (
                    validate(tree.BinaryTree('_')('right'), tree.BinaryTree('_')('value'), high, rightIsValid => (
                      cont(leftIsValid && rightIsValid)
                    ))
                  ));
                }
                return 0 ||
                cont(true);
              })
            );
            return validate(tree, low, high);
          };
          return validate(tree);
        };
        let efficientValidate_inorderTraverse: (tree: HKT<'BinarySearchTree', T0> | null) => T.Bool;
        efficientValidate_inorderTraverse = tree => {
          let validate: (tree: HKT<'BinarySearchTree', T0> | null) => T.Bool;
          validate = $.Y(validate => (tree) => {
            if (tree) {
              let prev: HKT<'BinarySearchTree', T0> | null = null;
              let isInvalid = (
                tree.inorderTraverse_(tree => {
                  let doBreak = false;
                  if (prev) {
                    if (!this.less()(prev.BinaryTree('_')('value'), tree.BinaryTree('_')('value'))) {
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
      BinarySearchTree.prototype.equal = function (this: HKT<'BinarySearchTree', T0>, another) {
        return 0 ||
        this.inorderEqual(another as HKT<'BinarySearchTree', T0>) && 
        this.preorderEqual(another as HKT<'BinarySearchTree', T0>) && 
        this.postorderEqual(another as HKT<'BinarySearchTree', T0>);
      };
      BinarySearchTree.prototype.inorderEqual = function (this: HKT<'BinarySearchTree', T0>, another) {
        let inorderEqual: (tree0: HKT<'BinarySearchTree', T0>, tree1: HKT<'BinarySearchTree', T0>) => T.Bool = (
          () => true
        );
        inorderEqual = 
          $.applyL(inorderEqual)
          (inorderEqual => (tree0, tree1) => {
            let nextInorderEqual: (tree0: HKT<'BinarySearchTree', T0>, tree1: HKT<'BinarySearchTree', T0>) => T.Bool;
            nextInorderEqual = (tree0, tree1) => (
              tree0.compare(tree1, tree => tree.inorderMin(), tree => tree.inorderSuccessor(), shallowEqual)
            );
            return inorderEqual(tree0, tree1) && nextInorderEqual(tree0, tree1);
          });
        inorderEqual = 
          $.applyL(inorderEqual)
          (inorderEqual => (tree0, tree1) => {
            let nextInorderEqual: (tree0: HKT<'BinarySearchTree', T0>, tree1: HKT<'BinarySearchTree', T0>) => T.Bool;
            nextInorderEqual = (tree0, tree1) => (
              tree0.compare(tree1, tree => tree.inorderMax(), tree => tree.inorderPredecessor(), shallowEqual)
            );
            return inorderEqual(tree0, tree1) && nextInorderEqual(tree0, tree1);
          });
        return inorderEqual(this, another as HKT<'BinarySearchTree', T0>);
      };
      BinarySearchTree.prototype.preorderEqual = function (this: HKT<'BinarySearchTree', T0>, another) {
        let preorderEqual: (tree0: HKT<'BinarySearchTree', T0>, tree1: HKT<'BinarySearchTree', T0>) => T.Bool = (
          () => true
        );
        preorderEqual = 
          $.applyL(preorderEqual)
          (preorderEqual => (tree0, tree1) => {
            let nextPreorderEqual: (tree0: HKT<'BinarySearchTree', T0>, tree1: HKT<'BinarySearchTree', T0>) => T.Bool;
            nextPreorderEqual = (tree0, tree1) => (
              tree0.compare(tree1, tree => tree.preorderMin(), tree => tree.preorderSuccessor(), shallowEqual)
            );
            return preorderEqual(tree0, tree1) && nextPreorderEqual(tree0, tree1);
          });
        preorderEqual = 
          $.applyL(preorderEqual)
          (preorderEqual => (tree0, tree1) => {
            let nextPreorderEqual: (tree0: HKT<'BinarySearchTree', T0>, tree1: HKT<'BinarySearchTree', T0>) => T.Bool;
            nextPreorderEqual = (tree0, tree1) => (
              tree0.compare(tree1, tree => tree.preorderMax(), tree => tree.preorderPredecessor(), shallowEqual)
            );
            return preorderEqual(tree0, tree1) && nextPreorderEqual(tree0, tree1);
          });
        return preorderEqual(this, another as HKT<'BinarySearchTree', T0>);
      };
      BinarySearchTree.prototype.postorderEqual = function (this: HKT<'BinarySearchTree', T0>, another) {
        let postorderEqual: (tree0: HKT<'BinarySearchTree', T0>, tree1: HKT<'BinarySearchTree', T0>) => T.Bool = (
          () => true
        );
        postorderEqual = 
          $.applyL(postorderEqual)
          (postorderEqual => (tree0, tree1) => {
            let nextPostorderEqual: (tree0: HKT<'BinarySearchTree', T0>, tree1: HKT<'BinarySearchTree', T0>) => T.Bool;
            nextPostorderEqual = (tree0, tree1) => (
              tree0.compare(tree1, tree => tree.postorderMin(), tree => tree.postorderSuccessor(), shallowEqual)
            );
            return postorderEqual(tree0, tree1) && nextPostorderEqual(tree0, tree1);
          });
        postorderEqual = 
          $.applyL(postorderEqual)
          (postorderEqual => (tree0, tree1) => {
            let nextPostorderEqual: (tree0: HKT<'BinarySearchTree', T0>, tree1: HKT<'BinarySearchTree', T0>) => T.Bool;
            nextPostorderEqual = (tree0, tree1) => (
              tree0.compare(tree1, tree => tree.postorderMax(), tree => tree.postorderPredecessor(), shallowEqual)
            );
            return postorderEqual(tree0, tree1) && nextPostorderEqual(tree0, tree1);
          });
        return postorderEqual(this, another as HKT<'BinarySearchTree', T0>);
      };
      BinarySearchTree.prototype.compare = function (this: HKT<'BinarySearchTree', T0>, another, begin, next, compare) {
        let deepCompare: (tree0: HKT<BinarySearchTree, T0>, tree1: HKT<BinarySearchTree, T0>) => T.Bool;
        deepCompare = (tree0, tree1) => {
          let isEqual = true;
          let iterTree0: HKT<BinarySearchTree, T0> | null = begin(tree0);
          let iterTree1: HKT<BinarySearchTree, T0> | null = begin(tree1);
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
        return deepCompare(this as HKT<BinarySearchTree, T0>, another);
      };
      BinarySearchTree.prototype.findInsertionRange = function (this: HKT<'BinarySearchTree', T0>) {
        let findInsertionRange: (tree: HKT<'BinarySearchTree', T0>, acc?: $.Range<T0>) => $.Range<T0>;
        findInsertionRange = $.Y(findRange => (tree, acc = new Range) => {
          let parent = tree.BinaryTree('_')('parent');
          if (parent) {
            let value = parent.BinaryTree('_')('value');
            if (parent.BinaryTree('_')('left') === tree) {
              let maxValue = acc.max;
              if (TG.Undefined().guard(maxValue) || parent.less()(value, maxValue)) {
                return 0 ||
                findRange(parent, acc.setMax(value));
              }
            } else if (parent.BinaryTree('_')('right') === tree) {
              let minValue = acc.min;
              if (TG.Undefined().guard(minValue) || parent.less()(minValue, value)) {
                return 0 ||
                findRange(parent, acc.setMin(value));
              }
            }
          }
          return 0 ||
          acc;
        });
        let range = findInsertionRange(this);
        return range;
      };
      BinarySearchTree.prototype.shallowEqual = function (this: HKT<'BinarySearchTree', T0>, another) {
        return shallowEqual(this, another as HKT<'BinarySearchTree', T0>);
      };
      BinarySearchTree.prototype.isNewlyInserted = function (this: HKT<BinarySearchTree, T0>) {
        return this === treeNewlyInserted;
      };

      let shallowEqual: (tree0: HKT<'BinarySearchTree', T0>, tree1: HKT<'BinarySearchTree', T0>) => T.Bool;
      shallowEqual = (tree0, tree1) => (
        new Array.ES6([tree0.less(), tree1.less()])
          .reduceL<T.Bool>(true, (isEqual, less) => (
            isEqual &&
            !(
              less(tree0.BinaryTree('_')('value'), tree1.BinaryTree('_')('value')) || 
              less(tree1.BinaryTree('_')('value'), tree0.BinaryTree('_')('value'))
            )
          ))
      );
      
      let treeNewlyInserted: HKT<BinarySearchTree, T0> | null = null;
      BinarySearchTree.prototype[_.setNewlyInserted] = (tree) => {treeNewlyInserted = tree};
      Static.getNewlyInserted = () => treeNewlyInserted;

      return BinarySearchTree;
    }
  )
);

let BinarySearchTreeMixinPlus = (
  <BinarySearchTree extends NAryTree.Kind, T0>():
  $.Mixin<BinarySearchTree.Template.MixinPlus<BinarySearchTree, T0>, NAryTree.Template.Super<BinarySearchTree, T0>> =>
  $.applyL($.Mixin.identity<NAryTree.Template.Super<BinarySearchTree, T0>>())
  ($.applyR(_ => $.Mixin.compose(BinaryTreeMixinPlus<BinarySearchTree, T0>())(_)))
  ($.applyR(_ => $.Mixin.compose(BinarySearchTreeMixin<BinarySearchTree, T0>())(_)))
  (_ => _)
);

let BinarySearchTree = (function (): BinarySearchTree.Class {
  let BinarySearchTree: BinarySearchTree.Class;
  BinarySearchTree = (
    <T0>() => {
      let BinarySearchTree:
        $.Class<HKT<'BinarySearchTree', T0>, [value: T0]> &
        HKT.Static<'BinarySearchTree', T0> & 
        {hof: BinarySearchTree.HigherOrderFunctions};
      BinarySearchTree = (function (): $.Class<HKT<'BinarySearchTree', T0>, [value: T0]> {
        return 0 ||
        $.applyL(NAryTree.Super<'BinarySearchTree', T0>())
        ($.applyR(_ => BinarySearchTreeMixinPlus<'BinarySearchTree', T0>()(_)))
        (_ => _);
        return 0 ||
        $.applyL(NAryTree.Super<'BinarySearchTree', T0>())
        ($.applyR(_ => NAryTreeMixin<'BinarySearchTree', T0>()(_)))
        ($.applyR(_ => BinaryTreeMixin<'BinarySearchTree', T0>()(_)))
        ($.applyR(_ => BinarySearchTreeMixin<'BinarySearchTree', T0>()(_)))
        (_ => _);
      })() as typeof BinarySearchTree;
      let cloneBinarySearchTree = () => BinarySearchTreeThunk<T0>();
      cloneBinarySearchTree = () => {
        let NextBinarySearchTree = BinarySearchTreeThunk<T0>();
        let callMethod = NextBinarySearchTree.prototype.BinarySearchTree;
        $.Class.clone(BinarySearchTree, NextBinarySearchTree);
        NextBinarySearchTree.prototype.BinarySearchTree = callMethod;
        return NextBinarySearchTree;
      };
      BinarySearchTree.static = BinarySearchTree.prototype.BinarySearchTree.static;
      BinarySearchTree.static.static = BinarySearchTree.static;
      BinarySearchTree.static.ES6 = BinarySearchTree as typeof BinarySearchTree['ES6'];
      BinarySearchTree.static.clone = cloneBinarySearchTree as typeof BinarySearchTree['clone'];
      BinarySearchTree.static.hof = {};
      $.initializeProperties(BinarySearchTree.static, BinarySearchTree);
      return BinarySearchTree;
    }
  ) as BinarySearchTree.Constructor as BinarySearchTree.Class;
  let BinarySearchTreeThunk = BinarySearchTree;
  /*
  BinarySearchTree.Super = (
    <BinarySearchTree extends NAryTree.Kind, T0>():
    $.Class<BinarySearchTree.Template.Super<BinarySearchTree, T0>, [value: T0]> =>
    $.applyL
    (new $.Class<BinarySearchTree.Template.Super<BinarySearchTree, T0>, [value: T0]>(
      function (this, value) {
        this.ctorArgs = () => [value];
      }
    ))
    ($.applyR(Super => {
      Super.prototype.ctorArgs = () => {throw new ReferenceError};
      return Super;
    }))
    (_ => _)
  );
  let BinarySearchTreeSuper = BinarySearchTree.Super;
  */
  
  let Static = BinarySearchTree().static;
  $.initializeProperties(Static, BinarySearchTree, 'ES6', 'clone', 'is', 'hof');
  
  return BinarySearchTree;
})();

interface BinarySearchTree<
  T0
> extends
BinarySearchTree.Template<'BinarySearchTree', T0> {}

export {
  BinarySearchTree, 
  BinarySearchTreeMixin,
  BinarySearchTreeMixinPlus, 
  BinarySearchTreeInternalKeys,
}
export default BinarySearchTree;

import HKT = BinarySearchTree.HKT;
let newNAryTree = (
  <T0>(thisArg: BinarySearchTree<T.Any>, value: T0):
  BinarySearchTree<T0> => 
  new (thisArg.constructor/* || BinarySearchTree<T0>()*/)(value)
);

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree {
    interface KindToHKT<T0> {
      'BinarySearchTree T0': BinarySearchTree<T0>;
      'BinarySearchTree': BinarySearchTree<T0>;
    }
  }
}