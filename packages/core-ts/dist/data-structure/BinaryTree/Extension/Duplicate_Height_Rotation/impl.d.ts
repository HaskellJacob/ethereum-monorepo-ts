import { $Class } from 'lib/class';
import { $Mixin } from 'lib/mixin';
import { $Fluent_1 } from 'lib/primitive/Fluent';
import { BinaryTreeExtension_Duplicate } from 'lib/data-structure/BinaryTree/Extension/Duplicate/impl';
import { BinaryTreeExtension_Height_Rotation } from 'lib/data-structure/BinaryTree/Extension/Height_Rotation/impl';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
interface BinaryTreeExtensionSymbols {
    readonly BinaryTreeExtension_Duplicate_Height_Rotation: unique symbol;
    readonly T0: unique symbol;
}
declare const BinaryTreeExtensionSymbols: BinaryTreeExtensionSymbols;
declare let _: BinaryTreeExtensionSymbols;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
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
    interface Template<BinaryTree extends NAryTree.Kind, T0> {
        [_.BinaryTreeExtension_Duplicate_Height_Rotation]: true;
        [_.T0]: T0;
    }
    namespace Super {
        interface Template<BinaryTree extends NAryTree.Kind, T0> extends BinaryTreeExtension_Duplicate.Sub.Template<BinaryTree, T0>, BinaryTreeExtension_Height_Rotation.Sub.Template<BinaryTree, T0> {
        }
    }
    namespace Sub {
        interface Template<BinaryTree extends NAryTree.Kind, T0> extends BinaryTreeExtension.Super.Template<BinaryTree, T0>, BinaryTreeExtension.Template<BinaryTree, T0> {
        }
    }
    interface Static {
    }
}
declare let BinaryTreeExtension: (<T0>() => $Class<BinaryTreeExtension<T0>, [value: T0]>) & $BinaryTreeExtension.Static;
interface BinaryTreeExtension<T0> extends $Fluent_1.Sub.Template<'BinaryTreeExtension_Duplicate_Height_Rotation', T0>, BinaryTreeExtension.Sub.Template<'BinaryTreeExtension_Duplicate_Height_Rotation', T0> {
}
declare let BinaryTreeExtensionMixin: <BinaryTree extends keyof NAryTree.KindToHKT<any>, T0>() => $Mixin<$BinaryTreeExtension.Template<BinaryTree, T0>, $BinaryTreeExtension.Super.Template<BinaryTree, T0>>;
import $BinaryTreeExtension = BinaryTreeExtension;
export { BinaryTreeExtension as BinaryTreeExtension_Duplicate_Height_Rotation, BinaryTreeExtensionMixin as BinaryTreeExtension_Duplicate_Height_Rotation_Mixin, BinaryTreeExtensionSymbols as BinaryTreeExtension_Duplicate_Height_Rotation_Symbols };
