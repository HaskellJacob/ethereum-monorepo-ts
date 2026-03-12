import * as T from 'lib/type'
import * as TP from 'lib/type-primitive'
import {$Class} from 'lib/class'
import {$Fn} from 'lib/function'
import {$Mixin} from 'lib/mixin'
import {
  $placeholder,
  $applyL,
  $applyR,
  $call,
  $cast,
  $upcast,
  $create,
  $tryCatch,
  $define,
} from 'lib/common'
import {$trampoline, $Trampoline} from 'lib/trampoline'
import {$Fluent_1, $Fluent_1_Mixin} from 'lib/primitive/Fluent/impl'
import {Array} from 'lib/primitive/ArrayProxy'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'
import {StrictWeakOrdering} from 'lib/ordering'

let min = StrictWeakOrdering.min<T.Int>(StrictWeakOrdering.less);
let max = StrictWeakOrdering.max<T.Int>(StrictWeakOrdering.less);

interface BinaryTreeSymbols {
  readonly BinaryTree: unique symbol;
  readonly T0: unique symbol;
  readonly parent: unique symbol;
  readonly left: unique symbol;
  readonly right: unique symbol;
  readonly value: unique symbol;
}
const BinaryTreeSymbols = {
  BinaryTree: Symbol('BinaryTree T0'),
  T0: Symbol('T0'),
  parent: Symbol('BinaryTree.parent'),
  left: Symbol('BinaryTree.left'),
  right: Symbol('BinaryTree.right'),
  value: Symbol('BinaryTree.value'),
} as BinaryTreeSymbols;
let _ = BinaryTreeSymbols;

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree  {
    interface KindToHKT<T0> {
      'BinaryTree': BinaryTree<T0>;
      'BinaryTree T0': BinaryTree<T0>;
    }
  }
}
declare module 'lib/primitive/Fluent/impl' {
  namespace $Fluent_1 {
    interface KindToHKT<T0> {
      'BinaryTree': BinaryTree<T0>;
      'BinaryTree T0': BinaryTree<T0>;
    }
  }
}
declare namespace BinaryTree {
  interface Template<
    BinaryTree extends NAryTree.Kind,
    T0
  > {
    [_.BinaryTree]: true;
    [_.T0]: T0;
    [_.parent]: HKT<BinaryTree, T0> | null;
    [_.left]: HKT<BinaryTree, T0> | null;
    [_.right]: HKT<BinaryTree, T0> | null;
    [_.value]: T0;
    BinaryTree: <TKey extends keyof BinaryTree.Template<BinaryTree, T0>>(key: TKey) => this[TKey];
    _BinaryTree: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => this[(typeof _)[TPrivateKey]];
    setValue: (value: T0) => void;
    setLeft: (left: HKT<BinaryTree, T0> | null) => void;
    setRight: (right: HKT<BinaryTree, T0> | null) => void;
    /**
     * If this is root, this is undetached and the content of this interchanges with that of replacer while this is returned. 
     * Otherwise, this is detached and replacer is attached while replacer is returned.
     */
    transplant: (replacer: HKT<BinaryTree, T0> | null) => [replacerOrThis: HKT<BinaryTree, T0> | null][0];
    clone: () => HKT<BinaryTree, T0>;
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
  }

  namespace Super {
    interface Template<
      BinaryTree extends NAryTree.Kind, 
      T0
    >
    extends
    NAryTree.Sub.Template<BinaryTree, T0> {
    }
  }

  namespace Sub {
    interface Template<
      BinaryTree extends NAryTree.Kind, 
      T0
    >
    extends
    BinaryTree.Super.Template<BinaryTree, T0>,
    BinaryTree.Template<BinaryTree, T0> {
    }
  }

  interface Static {
    null: <BinaryTree extends NAryTree.Kind, T0 = T.Any>() => HKT<BinaryTree, T0>;
  }
}
let BinaryTree = (function () {
  let BinaryTree = (
    <T0>(): $Class<BinaryTree<T0>, [value: T0]> =>
    $applyL(NAryTree.Super<'BinaryTree', T0>())
    ($applyR(_ => $Fluent_1_Mixin<'BinaryTree', T0>()(_)))
    ($applyR(_ => (
      $applyL(_)
      ($applyR(_ => NAryTreeMixin<'BinaryTree', T0>()(_)))
      ($applyR(_ => BinaryTreeMixin<'BinaryTree', T0>()(_)))
      (_ => _)
    )))
    (_ => _)
  );
  let nullBinaryTree: BinaryTree.Static['null'];
  nullBinaryTree = <BinaryTree extends NAryTree.Kind, T0>() => $nullBinaryTree as HKT<BinaryTree, T0>;
  return TP.Object.assign(BinaryTree, $create<BinaryTree.Static>({
    null: nullBinaryTree,
  }))
})();
interface BinaryTree<T0>
extends
$Fluent_1.Sub.Template<'BinaryTree', T0>,
BinaryTree.Sub.Template<'BinaryTree', T0> {
}
let BinaryTreeMixin = (
  <BinaryTree extends NAryTree.Kind, T0>() =>
  new $Mixin<BinaryTree.Template<BinaryTree, T0>, BinaryTree.Super.Template<BinaryTree, T0>>(
    new $Class(function (this) {
      this[_.BinaryTree] = true;
      this[_.parent] = this[_.left] = this[_.right] = null;
      this[_.value] = this.value();
      this.value = function (this: $BinaryTree<T0>) {
        return this[_.value];
      }
    }),
    BinaryTree => {
      BinaryTree.prototype.newNAryTree = <T0>(value: T0) => (
        new ($BinaryTree<T0>())(value) as HKT<BinaryTree, T0>
      );
      BinaryTree.prototype.isNull = function (this: HKT<BinaryTree, T0>) {
        return this === $BinaryTree.null();
      };
      BinaryTree.prototype.isRoot = function (this: $BinaryTree<T0>) {
        return !this[_.parent];
      };
      BinaryTree.prototype.isLeaf = function (this: $BinaryTree<T0>) {
        return !this[_.left] && !this[_.right];
      };
      BinaryTree.prototype.toLabel = function (this: $BinaryTree<T0>) {
        if (this.isNull()) {
          return 'null';
        }
        return `'${this[_.value]}'`;
      };
      BinaryTree.prototype.closestAscendant = function (this: $BinaryTree<T0>) {
        return this[_.parent] as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.closestDescendants = function (this: $BinaryTree<T0>) {
        let children = new Array<HKT<BinaryTree, T0>>();
        if (!this.isNull()) {
          children.push((this[_.left] as HKT<BinaryTree, T0>) || $BinaryTree.null<BinaryTree, T0>());
          children.push((this[_.right] as HKT<BinaryTree, T0>) || $BinaryTree.null<BinaryTree, T0>());
        }
        return children;
      };
      BinaryTree.prototype.BinaryTree = function (this: typeof BinaryTree.prototype, key) {
        let method = BinaryTree.prototype[key];
        if (typeof method === 'function') {
          return method.bind(this);
        }
        throw new Error('A method is required.');
      }
      BinaryTree.prototype._BinaryTree = function (this: typeof BinaryTree.prototype, key) {
        return this[_[key]];
      }
      BinaryTree.prototype.setValue = function (this: $BinaryTree<T0>, value) {
        this[_.value] = value;
      };
      BinaryTree.prototype.setLeft = function (this: HKT<BinaryTree, T0>, left) {
        this[_.left] = left;
        if (left) {
          left[_.parent] = this;
        }
      };
      BinaryTree.prototype.setRight = function (this: HKT<BinaryTree, T0>, right) {
        this[_.right] = right;
        if (right) {
          right[_.parent] = this;
        }
      };
      // backup
      BinaryTree.prototype.transplant = function (this: $BinaryTree<T0>, replacer) {
        let parent = this[_.parent];
        if (!parent) {
          return this as HKT<BinaryTree, T0>;
        }
        if (parent[_.left] === this) {
          new $Fn(BinaryTree.prototype.setLeft).apply(parent, [replacer]);
        } else if (parent[_.right] === this) {
          new $Fn(BinaryTree.prototype.setRight).apply(parent, [replacer]);
        }
        this[_.parent] = null;
        return replacer;
      };
      BinaryTree.prototype.transplant = function (this: $BinaryTree<T0>, replacer) {
        let parent = this[_.parent];
        if (parent) {
          if (parent[_.left] === this) {
            parent.setLeft(replacer as $BinaryTree<T0> | null);
          } else if (parent[_.right] === this) {
            parent.setRight(replacer as $BinaryTree<T0> | null);
          }
          this[_.parent] = null;
          return replacer;
        } else if (replacer) {
          return $applyL(replacer as $BinaryTree<T0>)(replacer => {
            let {[_.left]: left, [_.right]: right, [_.value]: value} = this;
            this[_.value] = replacer[_.value];
            this.setLeft(replacer[_.left]);
            this.setRight(replacer[_.right]);
            replacer[_.parent] = null;
            replacer[_.value] = value;
            replacer.setLeft(left);
            replacer.setRight(right);
            return this as HKT<BinaryTree, T0>;
          });
        }
        throw new Error(`BinaryTree.prototype.transplant is not possible for replacer=null and this.parent=null.`);
      };
      BinaryTree.prototype.clone = function (this: $BinaryTree<T0>) {
        let clone: (tree: $BinaryTree<T0> | null) => [newTree: typeof tree][0];
        clone = $define(f => (tree, clone = f()) => {
          if (tree) {
            let newTree = tree.newNAryTree(tree[_.value]);
            newTree.setLeft(clone(tree[_.left]));
            newTree.setRight(clone(tree[_.right]));
            return newTree;
          }
          return null;
        });
        clone = tree => {
          let clone: (tree: $BinaryTree<T0> | null, cont?: $Trampoline.Cont<typeof tree>) => [newTree: typeof tree][0];
          clone = $trampoline((clone, tree, cont = tree => tree) => {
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
          });
          return clone(tree);
        };
        let newTree = this.newNAryTree(this[_.value]);
        newTree.setLeft(clone(this[_.left]));
        newTree.setRight(clone(this[_.right]));
        return newTree as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.inorderTraverse = function (this: $BinaryTree<T0>, callback) {
        let inorderTraverse: (tree: $BinaryTree<T0>) => void;
        inorderTraverse = $define(f => (tree, inorderTraverse = f()) => {
          if (tree[_.left]) inorderTraverse(tree[_.left]!);
          callback(tree as HKT<BinaryTree, T0>);
          if (tree[_.right]) inorderTraverse(tree[_.right]!);
        });
        inorderTraverse = tree => {
          let inorderTraverse: (tree: $BinaryTree<T0> | null, cont?: $Trampoline.Cont<void>) => void;
          inorderTraverse = $trampoline((inorderTraverse, tree, cont = () => {}) => {
            if (tree) {
              return (
                inorderTraverse(tree[_.left], () => (
                  callback(tree as HKT<BinaryTree, T0>),
                  inorderTraverse(tree[_.right], cont)
                ))
              );
            }
            return cont();
          });
          return inorderTraverse(tree);
        };
        inorderTraverse(this);
      };
      BinaryTree.prototype.postorderTraverse = function (this: $BinaryTree<T0>, callback) {
        let postorderTraverse: (tree: $BinaryTree<T0>) => void;
        postorderTraverse = $define(f => (tree, postorderTraverse = f()) => {
          if (tree[_.left]) postorderTraverse(tree[_.left]!);
          if (tree[_.right]) postorderTraverse(tree[_.right]!);
          callback(tree as HKT<BinaryTree, T0>);
        });
        postorderTraverse = tree => {
          let postorderTraverse: (tree: $BinaryTree<T0> | null, cont?: $Trampoline.Cont<void>) => void;
          postorderTraverse = $trampoline((postorderTraverse, tree, cont = () => {}) => {
            if (tree) {
              return (
                postorderTraverse(tree[_.left], () => (
                  postorderTraverse(tree[_.right], () => (
                    callback(tree as HKT<BinaryTree, T0>),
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
      BinaryTree.prototype.preorderTraverse = function (this: $BinaryTree<T0>, callback) {
        let preorderTraverse: (tree: $BinaryTree<T0> | null) => void;
        preorderTraverse = $define(f => (tree, preorderTraverse = f()) => {
          if (tree) {
            callback(tree as HKT<BinaryTree, T0>);
            preorderTraverse(tree[_.left]);
            preorderTraverse(tree[_.right]);
          }
        });
        return preorderTraverse(this);
      };
      BinaryTree.prototype.inorderTraverse_ = function (this: $BinaryTree<T0>, callback) {
        let inorderTraverse: (tree: $BinaryTree<T0>) => [didBreak: T.Bool][0];
        inorderTraverse = $define(f => (tree, inorderTraverse = f()) => {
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
          let inorderTraverse: (tree: $BinaryTree<T0> | null, cont?: $Trampoline.Cont<[doBreak: T.Bool][0]>) => [didBreak: T.Bool][0];
          inorderTraverse = $trampoline((inorderTraverse, tree, cont = doBreak => doBreak) => {
            if (tree) {
              return (
                inorderTraverse(tree[_.left], doBreak => {
                  if (doBreak) {
                    return cont(doBreak);
                  }
                  doBreak = callback(tree as HKT<BinaryTree, T0>);
                  if (doBreak) {
                    return cont(doBreak);
                  }
                  return inorderTraverse(tree[_.right], cont);
                })
              );
            }
            return cont(false);
          });
          return inorderTraverse(tree);
        };
        return inorderTraverse(this);
      };
      BinaryTree.prototype.computeHeight = function (this: $BinaryTree<T0>, callback) {
        let height: (tree: $BinaryTree<T0> | null) => T.Int = (
          tree => {
            if (tree) {
              let height = tree['_height_BinaryTree_'];
              return typeof height === 'number' ? height : -1;
            }
            return -1;
          }
        );
        let setHeight: (tree: $BinaryTree<T0>) => void = (
          (tree) => {
            tree['_height_BinaryTree_'] = max(height(tree[_.left]), height(tree[_.right])) + 1;
          }
        );
        this.postorderTraverse(tree => {
          setHeight(tree);
          callback(tree as HKT<BinaryTree, T0>, height(tree));
        });
      };
      BinaryTree.prototype.inorderMin = function (this: $BinaryTree<T0>) {
        let min: (tree: $BinaryTree<T0>) => $BinaryTree<T0>;
        min = $define(f => (tree, min = f()) => (
          tree[_.left] ? min(tree[_.left]!) : tree
        ));
        min = $trampoline((min, tree) => (
          tree[_.left] ? min(tree[_.left]!) : tree
        ));
        return min(this) as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.inorderMax = function (this: $BinaryTree<T0>) {
        let max: (tree: $BinaryTree<T0>) => $BinaryTree<T0>;
        max = $define(f => (tree, max = f()) => (
          tree[_.right] ? max(tree[_.right]!) : tree
        ));
        max = $trampoline((max, tree) => (
          tree[_.right] ? max(tree[_.right]!) : tree
        ));
        return max(this) as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.inorderSuccessor = function (this: $BinaryTree<T0>) {
        let successor: (tree: $BinaryTree<T0>, shouldSearchRight?: T.Bool) => $BinaryTree<T0> | null;
        successor = $define(f => (tree, shouldSearchRight = true, successor = f()) => {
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
        successor = $trampoline((successor, tree, shouldSearchRight = true) => {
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
        return successor(this) as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.inorderPredecessor = function (this: $BinaryTree<T0>) {
        let predecessor: (tree: $BinaryTree<T0>, shouldSearchLeft?: T.Bool) => $BinaryTree<T0> | null;
        predecessor = $define(f => (tree, shouldSearchLeft = true, predecessor = f()) => {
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
        predecessor = $trampoline((predecessor, tree, shouldSearchLeft = true) => {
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
        return predecessor(this) as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.preorderMin = function (this: HKT<BinaryTree, T0>) {
        return this;
      };
      BinaryTree.prototype.preorderMax = function (this: $BinaryTree<T0>) {
        return this.deepestRightmost() as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.preorderSuccessor = function (this: $BinaryTree<T0>) {
        let preorderSuccessor: (tree: $BinaryTree<T0> | null) => $BinaryTree<T0> | null;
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
      BinaryTree.prototype.preorderPredecessor = function (this: $BinaryTree<T0>) {
        let tree: $BinaryTree<T0> | null = this;
        if (!tree[_.parent] || tree === tree[_.parent]![_.left] || !tree[_.parent]![_.left]) {
          tree = tree[_.parent];
        } else {
          tree = tree[_.parent]![_.left]!;
          tree = tree.deepestRightmost();
        }
        return tree as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.postorderMin = function (this: $BinaryTree<T0>) {
        return this.deepestLeftmost() as HKT<BinaryTree, T0>;
      };
      BinaryTree.prototype.postorderMax = function (this: HKT<BinaryTree, T0>) {
        return this;
      };
      BinaryTree.prototype.postorderSuccessor = function (this: $BinaryTree<T0>) {
        let tree: $BinaryTree<T0> | null = this;
        if (!tree[_.parent] || tree === tree[_.parent]![_.right] || !tree[_.parent]![_.right]) {
          tree = tree[_.parent];
        } else {
          tree = tree[_.parent]![_.right]!;
          tree = tree.deepestLeftmost();
        }
        return tree as HKT<BinaryTree, T0> | null;
      };
      BinaryTree.prototype.postorderPredecessor = function (this: $BinaryTree<T0>) {
        let postorderPredecessor: (tree: $BinaryTree<T0> | null) => $BinaryTree<T0> | null;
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
      BinaryTree.prototype.deepestLeftmost = function (this: $BinaryTree<T0>) {
        let deepestLeftmost: (tree: $BinaryTree<T0>) => $BinaryTree<T0>;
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
      BinaryTree.prototype.deepestRightmost = function (this: $BinaryTree<T0>) {
        let deepestRightmost: (tree: $BinaryTree<T0>) => $BinaryTree<T0>;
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
      BinaryTree.prototype.closestAscendantRightSibling = function (this: $BinaryTree<T0>) {
        let closestAscendantRightSibling: (tree: $BinaryTree<T0> | null) => $BinaryTree<T0> | null;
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
      BinaryTree.prototype.closestAscendantLeftSibling = function (this: $BinaryTree<T0>) {
        let closestAscendantLeftSibling: (tree: $BinaryTree<T0> | null) => $BinaryTree<T0> | null;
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
      return BinaryTree;
    }
  )
);
let $nullBinaryTree = new (BinaryTree<T.Any>())($placeholder());

import HKT = NAryTree.HKT;
import $BinaryTree = BinaryTree;
import { TG } from '../..'
export {BinaryTree, BinaryTreeMixin, BinaryTreeSymbols}