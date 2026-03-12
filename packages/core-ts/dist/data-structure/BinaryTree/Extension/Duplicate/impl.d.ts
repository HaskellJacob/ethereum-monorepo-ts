import { $Class } from 'lib/class';
import { $Mixin } from 'lib/mixin';
import { $Fluent_1 } from 'lib/primitive/Fluent';
import { Array } from 'lib/primitive/ArrayProxy';
import { BinaryTree } from 'lib/data-structure/BinaryTree/impl';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
interface BinaryTreeExtensionSymbols {
    readonly BinaryTreeExtension_Duplicate: unique symbol;
    readonly T0: unique symbol;
    readonly values: unique symbol;
}
declare const BinaryTreeExtensionSymbols: BinaryTreeExtensionSymbols;
declare let _: BinaryTreeExtensionSymbols;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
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
    interface Template<BinaryTree extends NAryTree.Kind, T0> {
        [_.BinaryTreeExtension_Duplicate]: true;
        [_.T0]: T0;
        [_.values]: Array<T0>;
        BinaryTreeExtension_Duplicate: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => this[(typeof _)[TPrivateKey]];
    }
    namespace Super {
        interface Template<BinaryTree extends NAryTree.Kind, T0> extends BinaryTree.Sub.Template<BinaryTree, T0> {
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
interface BinaryTreeExtension<T0> extends $Fluent_1.Sub.Template<'BinaryTreeExtension_Duplicate', T0>, BinaryTreeExtension.Sub.Template<'BinaryTreeExtension_Duplicate', T0> {
}
declare let BinaryTreeExtensionMixin: <BinaryTree extends keyof NAryTree.KindToHKT<any>, T0>() => $Mixin<$BinaryTreeExtension.Template<BinaryTree, T0>, $BinaryTreeExtension.Super.Template<BinaryTree, T0>>;
import $BinaryTreeExtension = BinaryTreeExtension;
import BinaryTreeExtension_Duplicate = BinaryTreeExtension;
export { BinaryTreeExtension as BinaryTreeExtension_Duplicate, BinaryTreeExtensionMixin as BinaryTreeExtension_Duplicate_Mixin, BinaryTreeExtensionSymbols as BinaryTreeExtension_Duplicate_Symbols };
