import * as T from 'lib/type'
import * as $ from 'lib/$'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {CallMethod, callMethod} from 'lib/data-structure/common'

let less = $.StrictWeakOrdering.less<T.Int>((a, b) => a < b);
let min = $.StrictWeakOrdering.min(less);
let max = $.StrictWeakOrdering.max(less);

interface BinaryTreeInternalKeys {
  readonly BinaryTree: unique symbol;
  readonly parent: unique symbol;
  readonly left: unique symbol;
  readonly right: unique symbol;
  readonly value: unique symbol;
  readonly transplant: unique symbol;
  readonly swapValue: unique symbol;
}
const BinaryTreeInternalKeys = {
  BinaryTree: Symbol(),
  parent: Symbol(),
  left: Symbol(),
  right: Symbol(),
  value: Symbol(),
  transplant: Symbol(),
  swapValue: Symbol(),
} as BinaryTreeInternalKeys;
let _ = BinaryTreeInternalKeys;

declare namespace BinaryTree {
  type HKT<BinaryTree extends NAryTree.Kind, T0> = NAryTree.HKT<BinaryTree, T0>;

  interface Template<
    BinaryTree extends NAryTree.Kind,
    T0
  > extends
  BinaryTree.Template.Super<BinaryTree, T0>,
  BinaryTree.Template.Mixin<BinaryTree, T0> {}

  namespace Template {
    interface Mixin<
      BinaryTree extends NAryTree.Kind,
      T0
    > {
      [_.BinaryTree]: true;
      [_.parent]: HKT<BinaryTree, T0> | null;
      [_.left]: HKT<BinaryTree, T0> | null;
      [_.right]: HKT<BinaryTree, T0> | null;
      [_.value]: T0;
      [_.transplant]: (replacer: HKT<BinaryTree, T0> | null) => [replacerOrThis: HKT<BinaryTree, T0> | null][0];
      [_.swapValue]: (other: HKT<BinaryTree, T0>) => void;
      BinaryTree: (
        CallMethod<
          <TKey extends keyof Mixin<BinaryTree, T0>>(key: TKey) => Mixin<BinaryTree, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<BinaryTree, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<BinaryTree, T0>}
      );
      newNAryTree: (value: T0) => HKT<BinaryTree, T0>;
      clone: () => HKT<BinaryTree, T0>;
      setValue: (value: T0) => void;
      setLeft: (left: HKT<BinaryTree, T0> | null) => void;
      setRight: (right: HKT<BinaryTree, T0> | null) => void;
      /**
       * If this is root, this is not detached and the content of this interchanges with that of replacer while this is returned. 
       * Otherwise, this is detached and replacer is attached while replacer is returned.
       */
      transplant: (replacer: HKT<BinaryTree, T0> | null) => [replacerOrThis: HKT<BinaryTree, T0> | null][0];
      inorderTraverse: (callback: (tree: HKT<BinaryTree, T0>) => void) => void;
      postorderTraverse: (callback: (tree: HKT<BinaryTree, T0>) => void) => void;
      preorderTraverse: (callback: (tree: HKT<BinaryTree, T0>) => void) => void;
      inorderTraverse_: (callback: (tree: HKT<BinaryTree, T0>) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
      computeHeight: (callback: (tree: HKT<BinaryTree, T0>, height: T.Int) => void) => void;
      inorderMin: () => HKT<BinaryTree, T0>;
      inorderMax: () => HKT<BinaryTree, T0>;
      inorderSuccessor: () => HKT<BinaryTree, T0> | null;
      inorderPredecessor: () => HKT<BinaryTree, T0> | null;
      preorderMin: () => HKT<BinaryTree, T0>;
      preorderMax: () => HKT<BinaryTree, T0>;
      preorderSuccessor: () => HKT<BinaryTree, T0> | null;
      preorderPredecessor: () => HKT<BinaryTree, T0> | null;
      postorderMin: () => HKT<BinaryTree, T0>;
      postorderMax: () => HKT<BinaryTree, T0>;
      postorderSuccessor: () => HKT<BinaryTree, T0> | null;
      postorderPredecessor: () => HKT<BinaryTree, T0> | null;
      deepestLeftmost: () => HKT<BinaryTree, T0>;
      deepestRightmost: () => HKT<BinaryTree, T0>;
      /** the closest non-null right sibling of the ancestor of this */
      closestAscendantRightSibling: () => HKT<BinaryTree, T0> | null;
      /** the closest non-null left sibling of the ancestor of this */
      closestAscendantLeftSibling: () => HKT<BinaryTree, T0> | null;
      sizeIterator: () => $.Iterator<[size: T.Int, tree: HKT<BinaryTree, T0> | null, depth: T.Int]>;
      iterator: () => $.Iterator<[tree: HKT<BinaryTree, T0> | null][0]>;
      inorderIterator: this['iterator'];
    }

    interface Super<
      BinaryTree extends NAryTree.Kind,
      T0
    > extends
    NAryTree.Template<BinaryTree, T0> {}

    interface MixinPlus<
      BinaryTree extends NAryTree.Kind,
      T0
    > extends
    NAryTree.Template.Mixin<BinaryTree, T0>,
    BinaryTree.Template.Mixin<BinaryTree, T0> {}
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
      hof: BinaryTree.HigherOrderFunctions;
      null: () => HKT<BinaryTree, T0>;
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
  interface Static extends HKT.Static<'BinaryTree'> {}
  interface Constructor extends HKT.Constructor<'BinaryTree'> {}
  interface Class extends Constructor {
    /*
    Super: 
      <BinaryTree extends NAryTree.Kind, T0>() => 
      $.Class<BinaryTree.Template.Super<BinaryTree, T0>, [value: T0]>;
    */
    _: BinaryTreeInternalKeys;
  }
}

let BinaryTreeMixin = (
  <BinaryTree extends NAryTree.Kind, T0>() =>
  new $.Mixin<BinaryTree.Template.Mixin<BinaryTree, T0>, BinaryTree.Template.Super<BinaryTree, T0>>(
    new $.Class(function (this) {
      this[_.BinaryTree] = true;
      this[_.parent] = this[_.left] = this[_.right] = null;
      this[_.value] = this.ctorArgs()[0];
    }),
    BinaryTree => {
      BinaryTree.prototype.BinaryTree = callMethod(BinaryTree, _) as typeof BinaryTree['prototype']['BinaryTree'];

      let Static = BinaryTree.prototype.BinaryTree.static;
      Static = BinaryTree.prototype.BinaryTree.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<BinaryTree, T.Any> => 
        target !== undefined && target !== null && target[_.BinaryTree] === true
      );

      Static.null = () => nullBinaryTree() as HKT<BinaryTree, T0>;

      BinaryTree.prototype.new = function(this: HKT<'BinaryTree', T0>, value) {
        return newNAryTree(this, value) as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.newNAryTree = function (this: HKT<'BinaryTree', T0>, value) {
        return this.NAryTree()('newNAryTree')(value) as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.clone = function (this: HKT<'BinaryTree', T0>) {
        let clone: (tree: HKT<'BinaryTree', T0> | null) => [newTree: typeof tree][0];
        clone = $.Y(clone => (tree) => {
          if (tree) {
            let newTree = tree.newNAryTree(tree[_.value]);
            newTree.setLeft(clone(tree[_.left]));
            newTree.setRight(clone(tree[_.right]));
            return newTree;
          }
          return null;
        });
        clone = tree => {
          let clone: (tree: HKT<'BinaryTree', T0> | null, cont?: $.Y.Cont<typeof tree>) => [newTree: typeof tree][0];
          clone = $.Y.trampoline(
            $.Y.Gen_cps((clone, [tree, cont = (_ => _) as $.Y.Cont<typeof tree>]) => {
              if (tree) {
                let newTree = tree.newNAryTree(tree[_.value]);
                return (
                  clone(tree[_.left], left => (
                    clone(tree[_.right], right => (
                      newTree.setLeft(left),
                      newTree.setRight(right),
                      cont(newTree)
                    ))
                  ))
                );
              }
              return cont(null);
            })
          );
          return clone(tree);
        };
        let newTree = clone(this);
        return newTree as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.localClone = function (this: HKT<'BinaryTree', T0>) {
        let tree = this.newNAryTree(this[_.value]);
        let connect: (tree: HKT<'BinaryTree', T0>, subtree: HKT<'BinaryTree', T0>, index: T.Int) => void;
        connect = (tree, subtree, index) => {
          if (index == 0)
            tree.setLeft(subtree);
          else if (index == 1)
            tree.setRight(subtree);
        };
        return [tree as HKT<BinaryTree, T0>, connect as (tree: HKT<BinaryTree, T0>, subtree: HKT<BinaryTree, T0>, index: T.Int) => void];
      };
      BinaryTree.prototype.isNull = function (this: HKT<BinaryTree, T0>) {
        return this === Static.null();
      };
      BinaryTree.prototype.isRoot = function (this: HKT<'BinaryTree', T0>) {
        return !this[_.parent];
      };
      BinaryTree.prototype.isLeaf = function (this: HKT<'BinaryTree', T0>) {
        return !this[_.left] && !this[_.right];
      };
      BinaryTree.prototype.toLabel = function (this: HKT<'BinaryTree', T0>) {
        if (this.isNull()) {
          return 'null';
        }
        return `'${this[_.value]}'`;
      };
      BinaryTree.prototype.closestAscendant = function (this: HKT<'BinaryTree', T0>) {
        return this[_.parent] as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.closestDescendants = function (this: HKT<'BinaryTree', T0>) {
        let children: HKT<BinaryTree, T0>[] = [];
        if (!this.isNull()) {
          children.push((this[_.left] as HKT<BinaryTree, T0>) || Static.null());
          children.push((this[_.right] as HKT<BinaryTree, T0>) || Static.null());
        }
        return children;
      };
      BinaryTree.prototype[_.swapValue] = function (this: HKT<'BinaryTree', T0>, other) {
        let {[_.value]: value} = this;
        this[_.value] = other[_.value];
        other[_.value] = value;
      };
      BinaryTree.prototype.setValue = function (this: HKT<'BinaryTree', T0>, value) {
        this[_.value] = value;
      };
      BinaryTree.prototype.setLeft = function (this: HKT<'BinaryTree', T0>, left) {
        this[_.left] = left as HKT<'BinaryTree', T0> | null;
        if (left) {
          let {[_.parent]: parent} = left as HKT<'BinaryTree', T0>;
          if (parent) {
            if (parent[_.left] === left)
              parent.BinaryTree()('setLeft')(null);
            else if (parent[_.right] === left)
              parent.BinaryTree()('setRight')(null);
          }
          left[_.parent] = this;
        }
      };
      BinaryTree.prototype.setRight = function (this: HKT<'BinaryTree', T0>, right) {
        this[_.right] = right as HKT<'BinaryTree', T0> | null;
        if (right) {
          let {[_.parent]: parent} = right as HKT<'BinaryTree', T0>;
          if (parent) {
            if (parent[_.left] === right)
              parent.BinaryTree()('setLeft')(null);
            else if (parent[_.right] === right)
              parent.BinaryTree()('setRight')(null);
          }
          right[_.parent] = this;
        }
      };
      BinaryTree.prototype[_.transplant] = function (this: HKT<'BinaryTree', T0>, replacer) {
        let parent = this[_.parent];
        if (parent) {
          return 0 ||
          $.applyL({
            parent,
            replacer: replacer as HKT<'BinaryTree', T0> | null,
          })
          (({parent, replacer}) => {
            /* redundant because setLeft and setRight does the detachment of replacer from its parent
            if (replacer) {
              let {[_.parent]: replacerParent} = replacer;
              if (replacerParent) {
                if (replacerParent[_.left] === replacer)
                  replacerParent.BinaryTree()('setLeft')(null);
                else if (replacerParent[_.right] === replacer)
                  replacerParent.BinaryTree()('setRight')(null);
              }
            }
            */
            if (parent[_.left] === this) {
              parent.BinaryTree()('setLeft')(replacer);
            } else if (parent[_.right] === this) {
              parent.BinaryTree()('setRight')(replacer);
            }
            this[_.parent] = null;
            return replacer;
          }) as HKT<BinaryTree, T0>;
        } else if (replacer) {
          return 0 ||
          /*
          $.applyL(replacer as HKT<'BinaryTree', T0>)
          (replacer => {
            let {[_.parent]: replacerParent} = replacer;
            let {[_.value]: value, [_.left]: left, [_.right]: right} = this;

            this[_.value] = replacer[_.value];
            this.BinaryTree()('setLeft')(replacer[_.left]);
            this.BinaryTree()('setRight')(replacer[_.right]);
            if (replacerParent) {
              if (replacerParent[_.left] === replacer) {
                replacerParent.BinaryTree()('setLeft')(null);
              } else if (replacerParent[_.right] === replacer) {
                replacerParent.BinaryTree()('setRight')(null);
              }
            }

            replacer[_.value] = value;
            replacer[_.parent] = null;
            replacer.BinaryTree()('setLeft')(left);
            replacer.BinaryTree()('setRight')(right);

            return this;
          }) as HKT<BinaryTree, T0>;
          */
          $.applyL(replacer as HKT<'BinaryTree', T0>)
          (replacer => {
            let {[_.parent]: replacerParent} = replacer;
            let {[_.left]: left, [_.right]: right} = this;

            this[_.swapValue](replacer);
            
            this.BinaryTree()('setLeft')(replacer[_.left]);
            this.BinaryTree()('setRight')(replacer[_.right]);
            if (replacerParent) {
              if (replacerParent[_.left] === replacer) {
                replacerParent.BinaryTree()('setLeft')(null);
              } else if (replacerParent[_.right] === replacer) {
                replacerParent.BinaryTree()('setRight')(null);
              }
            }

            replacer[_.parent] = null;
            replacer.BinaryTree()('setLeft')(left);
            replacer.BinaryTree()('setRight')(right);

            return this;
          }) as HKT<BinaryTree, T0>;
        }
        throw new Error(`BinaryTree.prototype.transplant is not possible for replacer=null and this.parent=null.`);
      };
      BinaryTree.prototype.transplant = function (this: HKT<'BinaryTree', T0>, replacer) {
        return this[_.transplant](replacer as HKT<'BinaryTree', T0> | null) as HKT<BinaryTree, T0> | null;
      }
      BinaryTree.prototype.inorderTraverse = function (this: HKT<'BinaryTree', T0>, callback) {
        let inorderTraverse: (tree: HKT<'BinaryTree', T0>) => void;
        inorderTraverse = $.Y(inorderTraverse => (tree) => {
          if (tree[_.left]) inorderTraverse(tree[_.left]!);
          callback(tree as HKT<BinaryTree, T0>);
          if (tree[_.right]) inorderTraverse(tree[_.right]!);
        });
        inorderTraverse = tree => {
          let inorderTraverse: (tree: HKT<'BinaryTree', T0> | null, cont?: $.Y.Cont<void>) => void;
          inorderTraverse = $.Y.trampoline(
            $.Y.Gen_cps((inorderTraverse, [tree, cont = (() => {}) as $.Y.Cont<void>]) => {
              if (tree) {
                return 0 ||
                inorderTraverse(tree[_.left], () => (
                  callback(tree as HKT<BinaryTree, T0>),
                  inorderTraverse(tree[_.right], cont)
                ));
              }
              return 0 ||
              cont();
            })
          );
          return inorderTraverse(tree);
        };
        inorderTraverse(this);
      };
      BinaryTree.prototype.postorderTraverse = function (this: HKT<'BinaryTree', T0>, callback) {
        let postorderTraverse: (tree: HKT<'BinaryTree', T0>) => void;
        postorderTraverse = $.Y(postorderTraverse => (tree) => {
          if (tree[_.left]) postorderTraverse(tree[_.left]!);
          if (tree[_.right]) postorderTraverse(tree[_.right]!);
          callback(tree as HKT<BinaryTree, T0>);
        });
        postorderTraverse = tree => {
          let postorderTraverse: (tree: HKT<'BinaryTree', T0> | null, cont?: $.Y.Cont<void>) => void;
          postorderTraverse = $.Y.trampoline(
            $.Y.Gen_cps((postorderTraverse, [tree, cont = (() => {}) as $.Y.Cont<void>]) => {
              if (tree) {
                return 0 ||
                postorderTraverse(tree[_.left], () => (
                  postorderTraverse(tree[_.right], () => (
                    callback(tree as HKT<BinaryTree, T0>),
                    cont()
                  ))
                ));
              }
              return 0 ||
              cont();
            })
          );
          return postorderTraverse(tree);
        };
        return postorderTraverse(this);
      };
      BinaryTree.prototype.preorderTraverse = function (this: HKT<'BinaryTree', T0>, callback) {
        let preorderTraverse: (tree: HKT<'BinaryTree', T0> | null) => void;
        preorderTraverse = $.Y(preorderTraverse => (tree) => {
          if (tree) {
            callback(tree as HKT<BinaryTree, T0>);
            preorderTraverse(tree[_.left]);
            preorderTraverse(tree[_.right]);
          }
        });
        return preorderTraverse(this);
      };
      BinaryTree.prototype.inorderTraverse_ = function (this: HKT<'BinaryTree', T0>, callback) {
        let inorderTraverse: (tree: HKT<'BinaryTree', T0>) => [didBreak: T.Bool][0];
        inorderTraverse = $.Y(inorderTraverse => (tree) => {
          if (tree[_.left] && inorderTraverse(tree[_.left]!)) {
            return true;
          };
          if (callback(tree as HKT<BinaryTree, T0>)) {
            return true;
          };
          if (tree[_.right] && inorderTraverse(tree[_.right]!)) {
            return true;
          }
          return false;
        });
        inorderTraverse = tree => {
          let inorderTraverse: (tree: HKT<'BinaryTree', T0> | null, cont?: $.Y.Cont<[doBreak: T.Bool][0]>) => [didBreak: T.Bool][0];
          inorderTraverse = $.Y.trampoline(
            $.Y.Gen_cps((inorderTraverse, [tree, cont = (_ => _) as $.Y.Cont<[doBreak: T.Bool][0]>]) => {
              if (tree) {
                return 0 ||
                inorderTraverse(tree[_.left], doBreak => {
                  if (doBreak) {
                    return 0 ||
                    cont(doBreak);
                  }
                  doBreak = callback(tree as HKT<BinaryTree, T0>);
                  if (doBreak) {
                    return 0 ||
                    cont(doBreak);
                  }
                  return 0 ||
                  inorderTraverse(tree[_.right], cont);
                });
              }
              return 0 ||
              cont(false);
            })
          );
          return inorderTraverse(tree);
        };
        return inorderTraverse(this);
      };
      BinaryTree.prototype.computeHeight = function (this: HKT<'BinaryTree', T0>, callback) {
        let height: (tree: HKT<'BinaryTree', T0> | null) => T.Int = (
          tree => {
            if (tree) {
              let height = tree['_height_BinaryTree_'];
              return typeof height === 'number' ? height : -1;
            }
            return -1;
          }
        );
        let setHeight: (tree: HKT<'BinaryTree', T0>) => void = (
          (tree) => {
            tree['_height_BinaryTree_'] = max(height(tree[_.left]), height(tree[_.right])) + 1;
          }
        );
        this.postorderTraverse(tree => {
          setHeight(tree);
          callback(tree as HKT<BinaryTree, T0>, height(tree));
        });
      };
      BinaryTree.prototype.inorderMin = function (this: HKT<'BinaryTree', T0>) {
        let min: (tree: HKT<'BinaryTree', T0>) => HKT<'BinaryTree', T0>;
        min = $.Y(min => (tree) => (
          tree[_.left] ? min(tree[_.left]!) : tree
        ));
        min = $.Y.trampoline(
          $.Y.Gen_tailrec((min, [tree]) => (
            tree[_.left] ? min(tree[_.left]!) : tree
          ))
        );
        return min(this) as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.inorderMax = function (this: HKT<'BinaryTree', T0>) {
        let max: (tree: HKT<'BinaryTree', T0>) => HKT<'BinaryTree', T0>;
        max = $.Y(max => (tree) => (
          tree[_.right] ? max(tree[_.right]!) : tree
        ));
        max = $.Y.trampoline(
          $.Y.Gen_tailrec((max, [tree]) => (
            tree[_.right] ? max(tree[_.right]!) : tree
          ))
        );
        return max(this) as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.inorderSuccessor = function (this: HKT<'BinaryTree', T0>) {
        let successor: (tree: HKT<'BinaryTree', T0>, shouldSearchRight?: T.Bool) => HKT<'BinaryTree', T0> | null;
        successor = $.Y(successor => (tree, shouldSearchRight = true) => {
          if (shouldSearchRight && tree[_.right]) {
            return tree[_.right]!.inorderMin();
          } else if (!tree[_.parent]) {
            return null
          } else if (tree[_.parent]![_.left] === tree) {
            return tree[_.parent]!;
          } else {
            return successor(tree[_.parent]!, false);
          }
        });
        successor = $.Y.trampoline(
          $.Y.Gen_tailrec((successor, [tree, shouldSearchRight = true]) => {
            if (shouldSearchRight && tree[_.right]) {
              return tree[_.right]!.inorderMin();
            } else if (!tree[_.parent]) {
              return null
            } else if (tree[_.parent]![_.left] === tree) {
              return tree[_.parent]!;
            } else {
              return successor(tree[_.parent]!, false);
            }
          })
        );
        return successor(this) as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.inorderPredecessor = function (this: HKT<'BinaryTree', T0>) {
        let predecessor: (tree: HKT<'BinaryTree', T0>, shouldSearchLeft?: T.Bool) => HKT<'BinaryTree', T0> | null;
        predecessor = $.Y(predecessor => (tree, shouldSearchLeft = true) => {
          if (shouldSearchLeft && tree[_.left]) {
            return tree[_.left]!.inorderMax();
          } else if (!tree[_.parent]) {
            return null
          } else if (tree[_.parent]![_.right] === tree) {
            return tree[_.parent]!;
          } else {
            return predecessor(tree[_.parent]!, false);
          }
        });
        predecessor = $.Y.trampoline(
          $.Y.Gen_tailrec((predecessor, [tree, shouldSearchLeft = true]) => {
            if (shouldSearchLeft && tree[_.left]) {
              return tree[_.left]!.inorderMax();
            } else if (!tree[_.parent]) {
              return null
            } else if (tree[_.parent]![_.right] === tree) {
              return tree[_.parent]!;
            } else {
              return predecessor(tree[_.parent]!, false);
            }
          })
        );
        return predecessor(this) as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.preorderMin = function (this: HKT<'BinaryTree', T0>) {
        return this as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.preorderMax = function (this: HKT<'BinaryTree', T0>) {
        return this.deepestRightmost() as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.preorderSuccessor = function (this: HKT<'BinaryTree', T0>) {
        let preorderSuccessor: (tree: HKT<'BinaryTree', T0> | null) => HKT<'BinaryTree', T0> | null;
        preorderSuccessor = tree => {
          if (tree) {
            if (tree[_.left]) {
              tree = tree[_.left]!;
            } else {
              tree = tree.closestAscendantRightSibling();
            }
          }
          return tree;
        };
        return preorderSuccessor(this) as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.preorderPredecessor = function (this: HKT<'BinaryTree', T0>) {
        let tree: HKT<'BinaryTree', T0> | null = this;
        if (!tree[_.parent] || tree === tree[_.parent]![_.left] || !tree[_.parent]![_.left]) {
          tree = tree[_.parent];
        } else {
          tree = tree[_.parent]![_.left]!;
          tree = tree.deepestRightmost();
        }
        return tree as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.postorderMin = function (this: HKT<'BinaryTree', T0>) {
        return this.deepestLeftmost() as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.postorderMax = function (this: HKT<BinaryTree, T0>) {
        return this;
      };
      BinaryTree.prototype.postorderSuccessor = function (this: HKT<'BinaryTree', T0>) {
        let tree: HKT<'BinaryTree', T0> | null = this;
        let parent: HKT<'BinaryTree', T0> | null = null;
        let right: HKT<'BinaryTree', T0> | null = null;
        if (!(parent = tree[_.parent]) || tree === (right = parent[_.right]) || !right) {
          tree = parent;
        } else {
          tree = right;
          tree = tree.deepestLeftmost();
        }
        return tree as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.postorderPredecessor = function (this: HKT<'BinaryTree', T0>) {
        let postorderPredecessor: (tree: HKT<'BinaryTree', T0> | null) => HKT<'BinaryTree', T0> | null;
        postorderPredecessor = tree => {
          if (tree) {
            if (tree[_.right]) {
              tree = tree[_.right]!;
            } else if (tree[_.left]) {
              tree = tree[_.left]!;
            } else {
              tree = tree.closestAscendantLeftSibling();
            }
          }
          return tree;
        };
        return postorderPredecessor(this) as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.deepestLeftmost = function (this: HKT<'BinaryTree', T0>) {
        let deepestLeftmost: (tree: HKT<'BinaryTree', T0>) => HKT<'BinaryTree', T0>;
        deepestLeftmost = tree => {
          while (!tree[_.left] && tree[_.right]) {
            tree = tree[_.right]!;
          }
          while (tree[_.left]) {
            while (tree[_.left]) {
              tree = tree[_.left]!;
            }
            if (tree[_.right]) {
              tree = tree[_.right]!;
            }
          }
          return tree;
        };
        return deepestLeftmost(this) as HKT<BinaryTree, T0>;
      };
      /** experimental */
      BinaryTree.prototype.deepestLeftmost = function (this: HKT<'BinaryTree', T0>) {
        let deepestLeftmost: (tree: HKT<'BinaryTree', T0>) => HKT<'BinaryTree', T0>;
        deepestLeftmost = tree => {
          let left: HKT<'BinaryTree', T0> | null = null;
          let right: HKT<'BinaryTree', T0> | null = null;
          /* redundant
          while (!tree[_.left] && (right = tree[_.right])) {
            tree = right;
          }
          */
          while (tree[_.left] || tree[_.right]) {
            while (left = tree[_.left]) {
              tree = left;
            }
            if (right = tree[_.right]) {
              tree = right;
            }
          }
          return tree;
        };
        return deepestLeftmost(this) as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.deepestRightmost = function (this: HKT<'BinaryTree', T0>) {
        let deepestRightmost: (tree: HKT<'BinaryTree', T0>) => HKT<'BinaryTree', T0>;
        deepestRightmost = tree => {
          while (!tree[_.right] && tree[_.left]) {
            tree = tree[_.left]!;
          }
          while (tree[_.right]) {
            while (tree[_.right]) {
              tree = tree[_.right]!;
            }
            if (tree[_.left]) {
              tree = tree[_.left]!;
            }
          }
          return tree;
        };
        return deepestRightmost(this) as HKT<BinaryTree, T0>;
      };
      /** experimental */
      BinaryTree.prototype.deepestRightmost = function (this: HKT<'BinaryTree', T0>) {
        let deepestRightmost: (tree: HKT<'BinaryTree', T0>) => HKT<'BinaryTree', T0>;
        deepestRightmost = tree => {
          let left: HKT<'BinaryTree', T0> | null = null;
          let right: HKT<'BinaryTree', T0> | null = null;
          /* redundant
          while (!tree[_.right] && (left = tree[_.left])) {
            tree = left;
          }
          */
          while (tree[_.left] || tree[_.right]) {
            while (right = tree[_.right]) {
              tree = right;
            }
            if (left = tree[_.left]) {
              tree = left;
            }
          }
          return tree;
        };
        return deepestRightmost(this) as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.closestAscendantRightSibling = function (this: HKT<'BinaryTree', T0>) {
        let closestAscendantRightSibling: (tree: HKT<'BinaryTree', T0> | null) => HKT<'BinaryTree', T0> | null;
        closestAscendantRightSibling = tree => {
          if (tree) {
            let prevTree = tree;
            while (tree && (!tree[_.right] || tree[_.right]! === prevTree)) {
              prevTree = tree;
              tree = tree[_.parent];
            }
            if (tree) {
              tree = tree[_.right];
            }
          }
          return tree;
        };
        return closestAscendantRightSibling(this) as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.closestAscendantLeftSibling = function (this: HKT<'BinaryTree', T0>) {
        let closestAscendantLeftSibling: (tree: HKT<'BinaryTree', T0> | null) => HKT<'BinaryTree', T0> | null;
        closestAscendantLeftSibling = tree => {
          if (tree) {
            let prevTree = tree;
            while (tree && (!tree[_.left] || tree[_.left]! === prevTree)) {
              prevTree = tree;
              tree = tree[_.parent];
            }
            if (tree) {
              tree = tree[_.left];
            }
          }
          return tree;
        };
        return closestAscendantLeftSibling(this) as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.sizeIterator = function (this: HKT<'BinaryTree', T0>) {
        type TAcc = [size: T.Int, tree: HKT<'BinaryTree', T0> | null, depth: T.Int];
        let size:
          (tree: HKT<'BinaryTree', T0> | null, acc?: TAcc, cont?: $.Iterator.Cont<TAcc>, brk?: T.Bool) =>
          $.Iterator<TAcc>;
        size = $.Iterator.Y(size => (tree, acc = [0, tree, 0], cont = _ => _, brk = false) => {
          if (brk)
            return 0 ||
            new $.Iterator.ES6(() => cont(acc), acc).skip();
          if (tree) {
            let depth = acc[2];
            cont = $.applyL(cont)(cont => acc => (
              acc = [acc[0], acc[1], depth + 1],
              new $.Iterator.ES6(() => size(tree.BinaryTree('_')('right'), acc, cont), acc).skip()
            ));
            cont = $.applyL(cont)(cont => acc => (
              acc = [acc[0], acc[1], depth + 1],
              new $.Iterator.ES6(() => size(tree.BinaryTree('_')('left'), acc, cont), acc).skip()
            ));
            cont = $.applyL(cont)(cont => acc => (
              acc = [acc[0] + tree.localSize(), tree, depth],
              new $.Iterator.ES6(() => size(tree, acc, cont, true), acc)
            ));
          }
          return 0 ||
          new $.Iterator.ES6(() => size(tree, acc, cont, true), acc).skip();
        });
        return size(this) as $.Iterator<[size: T.Int, tree: HKT<BinaryTree, T0> | null, depth: T.Int]>;
      };
      BinaryTree.prototype.inorderIterator = function (this: HKT<'BinaryTree', T0>) {
        let inorderTraverse: 
          (tree: HKT<'BinaryTree', T0> | null, acc?: HKT<'BinaryTree', T0> | null, cont?: $.Iterator.Cont<HKT<'BinaryTree', T0> | null>, brk?: T.Bool) => 
          $.Iterator<HKT<'BinaryTree', T0> | null>;
        inorderTraverse = $.Iterator.Y(inorderTraverse => (tree, acc = tree, cont = _ => _, brk = false) => {
          if (brk)
            return 0 ||
            new $.Iterator.ES6(() => cont(acc), acc).skip();
          if (tree) {
            let nextTree = tree.inorderSuccessor();
            return 0 ||
            new $.Iterator.ES6(() => inorderTraverse(nextTree, nextTree || acc, cont, !nextTree), tree);
          }
          return 0 ||
          new $.Iterator.ES6(() => inorderTraverse(tree, acc, cont, true), acc).skip();
        });
        //return inorderTraverse(this.inorderMin()) as $.Iterator<HKT<BinaryTree, T0>>;
        inorderTraverse = $.Iterator.Y(inorderTraverse => (tree, acc = tree, cont = _ => _, brk = false) => {
          if (brk)
            return 0 ||
            new $.Iterator.ES6(() => cont(acc), acc).skip();
          if (tree) {
            cont = $.applyL(cont)(cont => acc => (
              new $.Iterator.ES6(() => inorderTraverse(tree.BinaryTree('_')('right'), acc, cont), acc).skip()
            ));
            cont = $.applyL(cont)(cont => acc => (
              acc = tree,
              new $.Iterator.ES6(() => inorderTraverse(tree, acc, cont, true), acc)
            ));
            cont = $.applyL(cont)(cont => acc => (
              new $.Iterator.ES6(() => inorderTraverse(tree.BinaryTree('_')('left'), acc, cont), acc).skip()
            ));
            return 0 ||
            new $.Iterator.ES6(() => inorderTraverse(tree, acc, cont, true), acc).skip();
          }
          return 0 ||
          new $.Iterator.ES6(() => inorderTraverse(tree, acc, cont, true), acc).skip();
        });
        return inorderTraverse(this) as $.Iterator<HKT<BinaryTree, T0>>;
      };
      BinaryTree.prototype.iterator = BinaryTree.prototype.inorderIterator;
      return BinaryTree;
    }
  )
);

let BinaryTreeMixinPlus = (
  <BinaryTree extends NAryTree.Kind, T0>():
  $.Mixin<BinaryTree.Template.MixinPlus<BinaryTree, T0>, NAryTree.Template.Super<BinaryTree, T0>> =>
  $.applyL($.Mixin.identity<NAryTree.Template.Super<BinaryTree, T0>>())
  ($.applyR(_ => $.Mixin.compose(NAryTreeMixin<BinaryTree, T0>())(_)))
  ($.applyR(_ => $.Mixin.compose(BinaryTreeMixin<BinaryTree, T0>())(_)))
  (_ => _)
);

let BinaryTree = (function (): BinaryTree.Class {
  let BinaryTree: BinaryTree.Class;
  BinaryTree = (
    <T0>() => {
      let BinaryTree:
        $.Class<HKT<'BinaryTree', T0>, [value: T0]> &
        HKT.Static<'BinaryTree'> & 
        {hof: BinaryTree.HigherOrderFunctions};
      BinaryTree = (function (): $.Class<HKT<'BinaryTree', T0>, [value: T0]> {
        return 0 ||
        $.applyL(NAryTree.Super<'BinaryTree', T0>())
        ($.applyR(_ => BinaryTreeMixinPlus<'BinaryTree', T0>()(_)))
        (_ => _);
        return 0 ||
        $.applyL(NAryTree.Super<'BinaryTree', T0>())
        ($.applyR(_ => NAryTreeMixin<'BinaryTree', T0>()(_)))
        ($.applyR(_ => BinaryTreeMixin<'BinaryTree', T0>()(_)))
        (_ => _);
      })() as typeof BinaryTree;
      let cloneBinaryTree = () => BinaryTreeThunk<T0>();
      cloneBinaryTree = () => {
        let NextBinaryTree = BinaryTreeThunk<T0>();
        let callMethod = NextBinaryTree.prototype.BinaryTree;
        $.Class.clone(BinaryTree, NextBinaryTree);
        NextBinaryTree.prototype.BinaryTree = callMethod;
        return NextBinaryTree;
      };
      BinaryTree.static = BinaryTree.prototype.BinaryTree.static;
      BinaryTree.static.static = BinaryTree.static;
      BinaryTree.static.ES6 = BinaryTree as typeof BinaryTree['ES6'];
      BinaryTree.static.clone = cloneBinaryTree as typeof BinaryTree['clone'];
      BinaryTree.static.hof = {};
      let nullBinaryTree = (function (): BinaryTree.Static['null'] {
        let nullBinaryTree = new BinaryTree($.placeholder());
        return () => nullBinaryTree;
      })();
      BinaryTree.static.null = nullBinaryTree;
      $.initializeProperties(BinaryTree.static, BinaryTree);
      return BinaryTree;
    }
  ) as BinaryTree.Constructor as BinaryTree.Class;
  let BinaryTreeThunk = BinaryTree;
  /*
  BinaryTree.Super = (
    <BinaryTree extends NAryTree.Kind, T0>():
    $.Class<BinaryTree.Template.Super<BinaryTree, T0>, [value: T0]> =>
    $.applyL
    (new $.Class<BinaryTree.Template.Super<BinaryTree, T0>, [value: T0]>(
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
  let BinaryTreeSuper = BinaryTree.Super;
  */
  
  let Static = BinaryTree().static;
  $.initializeProperties(Static, BinaryTree, 'ES6', 'clone', 'is', 'hof', 'null');

  BinaryTree._ = _;
  
  return BinaryTree;
})();

interface BinaryTree<
  T0
> extends
BinaryTree.Template<'BinaryTree', T0> {}

let newNAryTree = (
  <T0>(thisArg: HKT<'BinaryTree', T0>, value: T0):
  HKT<'BinaryTree', T0> => 
  new (thisArg.constructor/* || BinaryTree<T0>()*/)(value)
);

let nullBinaryTree = BinaryTree.null;

export {
  BinaryTree, 
  BinaryTreeMixin,
  BinaryTreeMixinPlus, 
  BinaryTreeInternalKeys
}
export default BinaryTree;

import HKT = BinaryTree.HKT;

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree {
    interface KindToHKT<T0> {
      'BinaryTree T0': BinaryTree<T0>;
      'BinaryTree': BinaryTree<T0>;
    }
  }
}