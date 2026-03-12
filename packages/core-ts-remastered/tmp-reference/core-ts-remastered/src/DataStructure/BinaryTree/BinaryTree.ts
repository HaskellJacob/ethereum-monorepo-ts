import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Fluent, FluentMixin, FluentSymbols} from 'lib/DataStructure/Fluent'
import {NAryTree, NAryTreeMixin, NAryTreeSymbols} from 'lib/DataStructure/NAryTree'
import {VectorES6 as Vector} from 'lib/DataStructure/Vector'

interface BinaryTreeSymbols {
  readonly BinaryTree: unique symbol;
  readonly TValue: unique symbol;
  readonly parent: unique symbol;
  readonly left: unique symbol;
  readonly right: unique symbol;
  readonly value: unique symbol;
}
const BinaryTreeSymbols = {
  BinaryTree: Symbol('BinaryTree<TValue>'),
  TValue: Symbol('TValue'),
  parent: Symbol('parent'),
  left: Symbol('left'),
  right: Symbol('right'),
  value: Symbol('value'),
} as BinaryTreeSymbols;
let _ = BinaryTreeSymbols;

declare namespace BinaryTree {
  interface Class<TValue> extends NAryTree.Class {
    [_.BinaryTree]: true;
    [_.TValue]: TValue;
  }
  interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> 
  extends 
  BinaryTree.Class<TValue>,
  NAryTree.Template<TBinaryTree> {
    BinaryTree: <TName extends keyof (typeof _)>(this: TBinaryTree, name: TName) => Template<TValue, TBinaryTree>[(typeof _)[TName]];
    [_.parent]: TBinaryTree | null;
    [_.left]: TBinaryTree | null;
    [_.right]: TBinaryTree | null;
    [_.value]: TValue;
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
    //newBinaryTree: (this: TBinaryTree, value: TValue) => TBinaryTree;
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
  type Constructor = <TValue = T.Any>() => C.Class<BinaryTree<TValue>> & C.Class<{}, [value: TValue]>;
  interface Static {
    null: BinaryTree;
    Base: <TValue>() => C.Class<BinaryTree.Base<TValue>/* & NAryTree.Base*/ & Fluent.Base, [value: TValue]>;
  }
  namespace Base {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> 
    extends 
    T.Object.Pick<BinaryTree.Template<TValue, TBinaryTree>, typeof _['value']>,
    NAryTree.Template<TBinaryTree>, NAryTree.Base.Template<TBinaryTree> {
      newBinaryTree: <T0Value>(this: this, value: T0Value) => BinaryTree<T0Value>;
      nullBinaryTree: () => BinaryTree;
    }
  }
  interface Base<TValue> extends Base.Template<TValue> {}
}
interface BinaryTree<TValue = T.Any> 
extends 
BinaryTree.Template<TValue, BinaryTree<TValue>>, BinaryTree.Base.Template<TValue, BinaryTree<TValue>>,
Fluent.Template<BinaryTree<TValue>>, Fluent.Base.Template<BinaryTree<TValue>> {
}
let BinaryTreeMixin = <TValue>() => new C.Mixin<
  C.Class<BinaryTree<TValue>>, 
  C.Class<BinaryTree.Base<TValue>>
>(
  (SuperClass, enhanceThis) => {
    let BinaryTree = new C.Class<BinaryTree<TValue>>(
      function (this) {
        this[_.BinaryTree] = true;
        this[_.TValue] = U.placeholder();
        this[_.parent] = this[_.left] = this[_.right] = null;
      }
    );
    BinaryTree.prototype.BinaryTree = function (this, name) {
      return this[_[name]];
    };
    BinaryTree.prototype.setValue = function (this, value) {
      this[_.value] = value;
    };
    BinaryTree.prototype.setLeft = function (this, left) {
      this[_.left] = left;
      if (left) {
        left[_.parent] = this;
      }
    };
    BinaryTree.prototype.setRight = function (this, right) {
      this[_.right] = right;
      if (right) {
        right[_.parent] = this;
      }
    };
    BinaryTree.prototype.isNull = function (this) {
      return this === enhanceThis(this).nullBinaryTree();
    };
    // backup
    BinaryTree.prototype.transplant = function (this, replacer) {
      let parent = this[_.parent];
      if (!parent) {
        return this;
      }
      if (parent[_.left] === this) {
        new C.Fn(BinaryTree.prototype.setLeft).apply(parent, [replacer]);
      } else if (parent[_.right] === this) {
        new C.Fn(BinaryTree.prototype.setRight).apply(parent, [replacer]);
      }
      this[_.parent] = null;
      return replacer;
    };
    BinaryTree.prototype.transplant = function (this, replacer) {
      let parent = this[_.parent];
      if (parent) {
        if (parent[_.left] === this) {
          new C.Fn(BinaryTree.prototype.setLeft).apply(parent, [replacer]);
        } else if (parent[_.right] === this) {
          new C.Fn(BinaryTree.prototype.setRight).apply(parent, [replacer]);
        }
        this[_.parent] = null;
        return replacer;
      } else if (replacer) {
        let {[_.left]: left, [_.right]: right, [_.value]: value} = this;
        this[_.value] = replacer[_.value];
        new C.Fn(BinaryTree.prototype.setLeft).apply(this, [replacer[_.left]]);
        new C.Fn(BinaryTree.prototype.setRight).apply(this, [replacer[_.right]]);
        replacer[_.parent] = null;
        replacer[_.value] = value;
        new C.Fn(BinaryTree.prototype.setLeft).apply(replacer, [left]);
        new C.Fn(BinaryTree.prototype.setRight).apply(replacer, [right]);
        return this;
      }
      throw new Error(`BinaryTree.prototype.transplant is not possible for replacer=null and this.parent=null.`);
    };
    BinaryTree.prototype.isRoot = function (this) {
      return !this[_.parent];
    };
    BinaryTree.prototype.isLeaf = function (this) {
      return !this[_.left] && !this[_.right];
    };
    BinaryTree.prototype.toLabel = function (this) {
      if (this.isNull()) {
        return 'null';
      }
      return `'${this[_.value]}'`;
    };
    BinaryTree.prototype.closestAscendant = function (this) {
      return this[_.parent];
    };
    BinaryTree.prototype.closestDescendants = function (this) {
      let children = new Vector<BinaryTree<TValue>>();
      if (!this.isNull()) {
        children.push(this[_.left] || enhanceThis(this).nullBinaryTree());
        children.push(this[_.right] || enhanceThis(this).nullBinaryTree());
      }
      return children;
    };
    BinaryTree.prototype.clone = function (this) {
      let clone: (tree: BinaryTree<TValue> | null) => [newTree: typeof tree][0];
      clone = U.define(f => (tree, clone = f()) => {
        if (tree) {
          let newTree = enhanceThis(tree).newBinaryTree(tree[_.value]);
          newTree.setLeft(clone(tree[_.left]));
          newTree.setRight(clone(tree[_.right]));
          return newTree;
        }
        return null;
      });
      clone = tree => {
        let clone: (tree: BinaryTree<TValue> | null, cont?: U.Trampoline.Cont<typeof tree>) => [newTree: typeof tree][0];
        clone = U.trampoline_((clone, tree, cont = tree => tree) => {
          if (tree) {
            let newTree = enhanceThis(tree).newBinaryTree(tree[_.value]);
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
      let newTree = enhanceThis(this).newBinaryTree(this[_.value]);
      newTree.setLeft(clone(this[_.left]));
      newTree.setRight(clone(this[_.right]));
      return newTree;
    };
    BinaryTree.prototype.inorderTraverse = function (this, callback) {
      let inorderTraverse: (tree: BinaryTree<TValue>) => void;
      inorderTraverse = U.define(f => (tree, inorderTraverse = f()) => {
        if (tree[_.left]) inorderTraverse(tree[_.left]!);
        callback(tree);
        if (tree[_.right]) inorderTraverse(tree[_.right]!);
      });
      inorderTraverse = tree => {
        let inorderTraverse: (tree: BinaryTree<TValue> | null, cont?: U.Trampoline.Cont<void>) => void;
        inorderTraverse = U.trampoline_((inorderTraverse, tree, cont = () => {}) => {
          if (tree) {
            return (
              inorderTraverse(tree[_.left], () => (
                callback(tree),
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
    BinaryTree.prototype.postorderTraverse = function (this, callback) {
      let postorderTraverse: (tree: BinaryTree<TValue>) => void;
      postorderTraverse = U.define(f => (tree, postorderTraverse = f()) => {
        if (tree[_.left]) postorderTraverse(tree[_.left]!);
        if (tree[_.right]) postorderTraverse(tree[_.right]!);
        callback(tree);
      });
      postorderTraverse = tree => {
        let postorderTraverse: (tree: BinaryTree<TValue> | null, cont?: U.Trampoline.Cont<void>) => void;
        postorderTraverse = U.trampoline_((postorderTraverse, tree, cont = () => {}) => {
          if (tree) {
            return (
              postorderTraverse(tree[_.left], () => (
                postorderTraverse(tree[_.right], () => (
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
      preorderTraverse = U.define(f => (tree, preorderTraverse = f()) => {
        if (tree) {
          callback(tree);
          preorderTraverse(tree[_.left]);
          preorderTraverse(tree[_.right]);
        }
      });
      return preorderTraverse(this);
    };
    BinaryTree.prototype.inorderTraverse_ = function (this, callback) {
      let inorderTraverse: (tree: BinaryTree<TValue>) => [didBreak: T.Bool][0];
      inorderTraverse = U.define(f => (tree, inorderTraverse = f()) => {
        if (tree[_.left] && inorderTraverse(tree[_.left]!)) {
          return true;
        };
        if (callback(tree)) {
          return true;
        };
        if (tree[_.right] && inorderTraverse(tree[_.right]!)) {
          return true;
        }
        return false;
      });
      inorderTraverse = tree => {
        let inorderTraverse: (tree: BinaryTree<TValue> | null, cont?: U.Trampoline.Cont<[doBreak: T.Bool][0]>) => [didBreak: T.Bool][0];
        inorderTraverse = U.trampoline_((inorderTraverse, tree, cont = doBreak => doBreak) => {
          if (tree) {
            return (
              inorderTraverse(tree[_.left], doBreak => {
                if (doBreak) {
                  return cont(doBreak);
                }
                doBreak = callback(tree);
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
    BinaryTree.prototype.computeHeight = function (this, callback) {
      let height: (tree: BinaryTree<TValue> | null) => T.Int = (
        tree => {
          if (tree) {
            let height = tree['_height_BinaryTree_'];
            return typeof height === 'number' ? height : -1;
          }
          return -1;
        }
      );
      let setHeight: (tree: BinaryTree<TValue>) => void = (
        (tree) => {
          tree['_height_BinaryTree_'] = max(height(tree[_.left]), height(tree[_.right])) + 1;
        }
      );
      this.postorderTraverse(tree => {
        setHeight(tree);
        callback(tree, height(tree));
      });
    };
    BinaryTree.prototype.inorderMin = function (this) {
      let min: (tree: BinaryTree<TValue>) => BinaryTree<TValue>;
      min = U.define(f => (tree, min = f()) => (
        tree[_.left] ? min(tree[_.left]!) : tree
      ));
      min = U.trampoline_((min, tree) => (
        tree[_.left] ? min(tree[_.left]!) : tree
      ));
      return min(this);
    };
    BinaryTree.prototype.inorderMax = function (this) {
      let max: (tree: BinaryTree<TValue>) => BinaryTree<TValue>;
      max = U.define(f => (tree, max = f()) => (
        tree[_.right] ? max(tree[_.right]!) : tree
      ));
      max = U.trampoline_((max, tree) => (
        tree[_.right] ? max(tree[_.right]!) : tree
      ));
      return max(this);
    };
    BinaryTree.prototype.inorderSuccessor = function (this) {
      let successor: (tree: BinaryTree<TValue>, shouldSearchRight?: T.Bool) => BinaryTree<TValue> | null;
      successor = U.define(f => (tree, shouldSearchRight = true, successor = f()) => {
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
      successor = U.trampoline_((successor, tree, shouldSearchRight = true) => {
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
      return successor(this);
    };
    BinaryTree.prototype.inorderPredecessor = function (this) {
      let predecessor: (tree: BinaryTree<TValue>, shouldSearchLeft?: T.Bool) => BinaryTree<TValue> | null;
      predecessor = U.define(f => (tree, shouldSearchLeft = true, predecessor = f()) => {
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
      predecessor = U.trampoline_((predecessor, tree, shouldSearchLeft = true) => {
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
      return predecessor(this);
    };
    BinaryTree.prototype.preorderSuccessor = function (this) {
      let preorderSuccessor: (tree: BinaryTree<TValue> | null) => BinaryTree<TValue> | null;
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
      return preorderSuccessor(this);
    };
    BinaryTree.prototype.preorderPredecessor = function (this) {
      let tree: BinaryTree<TValue> | null = this;
      if (!tree[_.parent] || tree === tree[_.parent]![_.left] || !tree[_.parent]![_.left]) {
        tree = tree[_.parent];
      } else {
        tree = tree[_.parent]![_.left]!;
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
      if (!tree[_.parent] || tree === tree[_.parent]![_.right] || !tree[_.parent]![_.right]) {
        tree = tree[_.parent];
      } else {
        tree = tree[_.parent]![_.right]!;
        tree = tree.deepestLeftmost();
      }
      return tree;
    };
    BinaryTree.prototype.postorderPredecessor = function (this) {
      let postorderPredecessor: (tree: BinaryTree<TValue> | null) => BinaryTree<TValue> | null;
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
      return deepestLeftmost(this);
    };
    BinaryTree.prototype.deepestRightmost = function (this) {
      let deepestRightmost: (tree: BinaryTree<TValue>) => BinaryTree<TValue>;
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
      return deepestRightmost(this);
    };
    BinaryTree.prototype.closestAscendantRightSibling = function (this) {
      let closestAscendantRightSibling: (tree: BinaryTree<TValue> | null) => BinaryTree<TValue> | null;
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
      return closestAscendantRightSibling(this);
    };
    BinaryTree.prototype.closestAscendantLeftSibling = function (this) {
      let closestAscendantLeftSibling: (tree: BinaryTree<TValue> | null) => BinaryTree<TValue> | null;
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
      return closestAscendantLeftSibling(this);
    };
    return BinaryTree;
  }
);
let BinaryTree = (function (): BinaryTree.Constructor & BinaryTree.Static {
  let BinaryTree: BinaryTree.Constructor;
  BinaryTree = <TValue>() => (function () {
    let BinaryTree = (
      C.mix(BinaryTreeBase<TValue>())
      .with(
        NAryTreeMixin, BinaryTreeMixin<TValue>(), 
        FluentMixin
      )
      .Class()
    );
    return BinaryTree;
  })();
  let BinaryTreeBase = <TValue>() => (function () {
    let BinaryTreeBase = new C.Class<BinaryTree.Base<TValue> & Fluent.Base, [value: TValue]>(
      function (this, value) {
        this[_.value] = value;
      }
    );
    BinaryTreeBase.prototype.newBinaryTree = value => new (BinaryTreeAlias<typeof value>())(value);
    BinaryTreeBase.prototype.nullBinaryTree = () => nullBinaryTree;
    BinaryTreeBase.prototype.newNAryTree = () => new NAryTree;
    BinaryTreeBase.prototype.newFluent = () => new Fluent;
    return BinaryTreeBase
  })();
  let nullBinaryTree = new (BinaryTree())(U.placeholder());
  return P.Object.assign(BinaryTree, {
    null: nullBinaryTree,
    Base: BinaryTreeBase,
  })
})();
let BinaryTreeAlias = BinaryTree;
let max = C.StrictWeakOrdering.max<T.Int>((a, b) => a < b);

export {BinaryTree, BinaryTreeMixin, BinaryTreeSymbols}