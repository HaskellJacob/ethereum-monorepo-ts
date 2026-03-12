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
import {$Fluent_1, $Fluent_1_Mixin} from 'lib/primitive/Fluent'
import {Array} from 'lib/primitive/ArrayProxy'
import {BinaryTree, BinaryTreeMixin, BinaryTreeSymbols} from 'lib/data-structure/BinaryTree/impl'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'

interface BinaryTreeExtensionSymbols {
  readonly BinaryTreeExtension_Duplicate: unique symbol;
  readonly T0: unique symbol;
  readonly values: unique symbol;
}
const BinaryTreeExtensionSymbols = {
  BinaryTreeExtension_Duplicate: Symbol('BinaryTreeExtension_Duplicate T0'),
  T0: Symbol('T0'),
  values: Symbol('BinaryTreeExtension_Duplicate.values'),
} as BinaryTreeExtensionSymbols;
let _ = BinaryTreeExtensionSymbols;
let _0 = BinaryTreeSymbols;

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree  {
    interface KindToHKT<T0> {
      'BinaryTreeExtension_Duplicate': BinaryTreeExtension_Duplicate<T0>;
      'BinaryTreeExtension_Duplicate T0': BinaryTreeExtension_Duplicate<T0>;
    }
  }
}
declare module 'lib/primitive/Fluent/impl' {
  namespace $Fluent_1 {
    interface KindToHKT<T0> {
      'BinaryTreeExtension_Duplicate': BinaryTreeExtension_Duplicate<T0>;
      'BinaryTreeExtension_Duplicate T0': BinaryTreeExtension_Duplicate<T0>;
    }
  }
}
declare namespace BinaryTreeExtension {
  interface Template<
    BinaryTree extends NAryTree.Kind,
    T0
  > {
    [_.BinaryTreeExtension_Duplicate]: true;
    [_.T0]: T0;
    [_.values]: Array<T0>;
    BinaryTreeExtension_Duplicate: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => this[(typeof _)[TPrivateKey]];
  }

  namespace Super {
    interface Template<
      BinaryTree extends NAryTree.Kind, 
      T0
    >
    extends
    BinaryTree.Sub.Template<BinaryTree, T0> {
    }
  }

  namespace Sub {
    interface Template<
      BinaryTree extends NAryTree.Kind, 
      T0
    >
    extends
    BinaryTreeExtension.Super.Template<BinaryTree, T0>,
    BinaryTreeExtension.Template<BinaryTree, T0> {
    }
  }

  interface Static {
  }
}
let BinaryTreeExtension = (function () {
  type Kind = 'BinaryTreeExtension_Duplicate';
  let BinaryTreeExtension = (
    <T0>(): $Class<BinaryTreeExtension<T0>, [value: T0]> =>
    $applyL(NAryTree.Super<Kind, T0>())
    ($applyR(_ => $Fluent_1_Mixin<Kind, T0>()(_)))
    ($applyR(_ => (
      $applyL(_)
      ($applyR(_ => NAryTreeMixin<Kind, T0>()(_)))
      ($applyR(_ => BinaryTreeMixin<Kind, T0>()(_)))
      ($applyR(_ => BinaryTreeExtensionMixin<Kind, T0>()(_)))
      (_ => _)
    )))
    (_ => _)
  );
  return TP.Object.assign(BinaryTreeExtension, $create<BinaryTreeExtension.Static>({
  }))
})();
interface BinaryTreeExtension<T0>
extends
$Fluent_1.Sub.Template<'BinaryTreeExtension_Duplicate', T0>,
BinaryTreeExtension.Sub.Template<'BinaryTreeExtension_Duplicate', T0> {
}
let BinaryTreeExtensionMixin = (
  <BinaryTree extends NAryTree.Kind, T0>() =>
  new $Mixin<BinaryTreeExtension.Template<BinaryTree, T0>, BinaryTreeExtension.Super.Template<BinaryTree, T0>>(
    new $Class(function (this) {
      this[_.BinaryTreeExtension_Duplicate] = true;
      this[_.values] = new Array();
    }),
    BinaryTreeExtension => {
      BinaryTreeExtension.prototype.BinaryTreeExtension_Duplicate = function (this: typeof BinaryTreeExtension.prototype, key) {
        return this[_[key]];
      };
      BinaryTreeExtension.prototype.setValue = function (this: BinaryTreeExtension<T0>, value) {
        this.BinaryTree('setValue')(value);
        this[_.values].push(value);
      };
      BinaryTreeExtension.prototype.toLabel = function (this: BinaryTreeExtension<T0>) {
        if (this.isNull()) {
          return 'null';
        }
        return `[${this[_.values].map(value => `'${value}'`)}]`;
      };
      BinaryTreeExtension.prototype.clone = function (this: BinaryTreeExtension<T0>) {
        let clone: (tree: BinaryTreeExtension<T0> | null) => [newTree: typeof tree][0];
        clone = $define(f => (tree, clone = f()) => {
          if (tree && tree[_.values].length != 0) {
            let values = tree[_.values];
            let newTree = tree.newNAryTree(values[0]);
            for (let i = 1, n = values.length; i ^ n; i++) {
              newTree.setValue(values[i]);
            }
            newTree.setLeft(clone(tree._BinaryTree('left')));
            newTree.setRight(clone(tree._BinaryTree('right')));
            return newTree;
          }
          return null;
        });
        let newTree = clone(this);
        if (!newTree) {
          throw new Error(`The tree cannot be cloned.`);
        }
        return newTree as HKT<BinaryTree, T0>;
      };
      return BinaryTreeExtension;
    }
  )
);

import HKT = NAryTree.HKT;
import $BinaryTreeExtension = BinaryTreeExtension;
import BinaryTreeExtension_Duplicate = BinaryTreeExtension;
export {
  BinaryTreeExtension as BinaryTreeExtension_Duplicate, 
  BinaryTreeExtensionMixin as BinaryTreeExtension_Duplicate_Mixin, 
  BinaryTreeExtensionSymbols as BinaryTreeExtension_Duplicate_Symbols
}