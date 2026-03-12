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
import {BinaryTree, BinaryTreeMixin} from 'lib/data-structure/BinaryTree/impl'
import {BinaryTreeExtension_Duplicate, BinaryTreeExtension_Duplicate_Mixin} from 'lib/data-structure/BinaryTree/Extension/Duplicate/impl'
import {BinaryTreeExtension_Height, BinaryTreeExtension_Height_Mixin} from 'lib/data-structure/BinaryTree/Extension/Height/impl'
import {BinaryTreeExtension_Rotation, BinaryTreeExtension_Rotation_Mixin} from 'lib/data-structure/BinaryTree/Extension/Rotation/impl'
import {BinaryTreeExtension_Height_Rotation, BinaryTreeExtension_Height_Rotation_Mixin} from 'lib/data-structure/BinaryTree/Extension/Height_Rotation/impl'
import {NAryTree, NAryTreeMixin} from 'lib/data-structure/NAryTree/impl'

interface BinaryTreeExtensionSymbols {
  readonly BinaryTreeExtension_Duplicate_Height_Rotation: unique symbol;
  readonly T0: unique symbol;
}
const BinaryTreeExtensionSymbols = {
  BinaryTreeExtension_Duplicate_Height_Rotation: Symbol('BinaryTreeExtension_Duplicate_Height_Rotation T0'),
  T0: Symbol('T0'),
} as BinaryTreeExtensionSymbols;
let _ = BinaryTreeExtensionSymbols;

declare module 'lib/data-structure/NAryTree/impl' {
  namespace NAryTree  {
    interface KindToHKT<T0> {
      'BinaryTreeExtension_Duplicate_Height_Rotation': BinaryTreeExtension<T0>;
      'BinaryTreeExtension_Duplicate_Height_Rotation T0': BinaryTreeExtension<T0>;
    }
  }
}
declare module 'lib/primitive/Fluent/impl' {
  namespace $Fluent_1 {
    interface KindToHKT<T0> {
      'BinaryTreeExtension_Duplicate_Height_Rotation': BinaryTreeExtension<T0>;
      'BinaryTreeExtension_Duplicate_Height_Rotation T0': BinaryTreeExtension<T0>;
    }
  }
}
declare namespace BinaryTreeExtension {
  interface Template<
    BinaryTree extends NAryTree.Kind,
    T0
  > {
    [_.BinaryTreeExtension_Duplicate_Height_Rotation]: true;
    [_.T0]: T0;
  }

  namespace Super {
    interface Template<
      BinaryTree extends NAryTree.Kind, 
      T0
    >
    extends
    BinaryTreeExtension_Duplicate.Sub.Template<BinaryTree, T0>,
    BinaryTreeExtension_Height_Rotation.Sub.Template<BinaryTree, T0> {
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
  type Kind = 'BinaryTreeExtension_Duplicate_Height_Rotation';
  let BinaryTreeExtension = (
    <T0>(): $Class<BinaryTreeExtension<T0>, [value: T0]> =>
    $applyL(NAryTree.Super<Kind, T0>())
    ($applyR(_ => $Fluent_1_Mixin<Kind, T0>()(_)))
    ($applyR(_ => (
      $applyL(_)
      ($applyR(_ => NAryTreeMixin<Kind, T0>()(_)))
      ($applyR(_ => BinaryTreeMixin<Kind, T0>()(_)))
      ($applyR(_ => BinaryTreeExtension_Duplicate_Mixin<Kind, T0>()(_)))
      ($applyR(_ => (
        $applyL(_)
        ($applyR(_ => BinaryTreeExtension_Height_Mixin<Kind, T0>()(_)))
        ($applyR(_ => BinaryTreeExtension_Rotation_Mixin<Kind, T0>()(_)))
        ($applyR(_ => BinaryTreeExtension_Height_Rotation_Mixin<Kind, T0>()(_)))
        (_ => _)
      )))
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
$Fluent_1.Sub.Template<'BinaryTreeExtension_Duplicate_Height_Rotation', T0>,
BinaryTreeExtension.Sub.Template<'BinaryTreeExtension_Duplicate_Height_Rotation', T0> {
}
let BinaryTreeExtensionMixin = (
  <BinaryTree extends NAryTree.Kind, T0>() =>
  new $Mixin<BinaryTreeExtension.Template<BinaryTree, T0>, BinaryTreeExtension.Super.Template<BinaryTree, T0>>(
    new $Class(function (this) {
      this[_.BinaryTreeExtension_Duplicate_Height_Rotation] = true;
    }),
    BinaryTree => {
      return BinaryTree;
    }
  )
);

import HKT = NAryTree.HKT;
import $BinaryTreeExtension = BinaryTreeExtension;
export {
  BinaryTreeExtension as BinaryTreeExtension_Duplicate_Height_Rotation, 
  BinaryTreeExtensionMixin as BinaryTreeExtension_Duplicate_Height_Rotation_Mixin, 
  BinaryTreeExtensionSymbols as BinaryTreeExtension_Duplicate_Height_Rotation_Symbols
}