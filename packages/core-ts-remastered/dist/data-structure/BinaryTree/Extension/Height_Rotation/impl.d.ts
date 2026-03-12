import * as T from 'lib/type';
import * as $ from 'lib/$';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
import { BinaryTree } from 'lib/data-structure/BinaryTree/impl';
import { BinaryTreeExtension_Height } from 'lib/data-structure/BinaryTree/Extension/Height/impl';
import { BinaryTreeExtension_Rotation } from 'lib/data-structure/BinaryTree/Extension/Rotation/impl';
import { CallMethod } from 'lib/data-structure/common';
interface BinaryTreeExtensionInternalKeys {
    readonly BinaryTreeExtension_Height_Rotation: unique symbol;
}
declare const BinaryTreeExtensionInternalKeys: BinaryTreeExtensionInternalKeys;
declare let _: BinaryTreeExtensionInternalKeys;
declare namespace BinaryTreeExtension {
    type HKT<BinaryTree extends NAryTree.Kind, T0> = NAryTree.HKT<BinaryTree, T0>;
    interface Template<BinaryTree extends NAryTree.Kind, T0> extends BinaryTreeExtension.Template.Super<BinaryTree, T0>, BinaryTreeExtension.Template.Mixin<BinaryTree, T0> {
    }
    namespace Template {
        interface Mixin<BinaryTree extends NAryTree.Kind, T0> {
            [_.BinaryTreeExtension_Height_Rotation]: true;
            BinaryTreeExtension_Height_Rotation: (CallMethod<(<TKey extends keyof Mixin<BinaryTree, T0>>(key: TKey) => Mixin<BinaryTree, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<BinaryTree, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<BinaryTree, T0>;
            });
            newNAryTree: (value: T0) => HKT<BinaryTree, T0>;
            clone: () => HKT<BinaryTree, T0>;
        }
        interface Super<BinaryTree extends NAryTree.Kind, T0> extends BinaryTreeExtension_Height.Template<BinaryTree, T0>, BinaryTreeExtension_Rotation.Template<BinaryTree, T0> {
        }
        interface MixinPlus<BinaryTree extends NAryTree.Kind, T0> extends BinaryTree.Template.MixinPlus<BinaryTree, T0>, BinaryTreeExtension_Height.Template.Mixin<BinaryTree, T0>, BinaryTreeExtension_Rotation.Template.Mixin<BinaryTree, T0>, BinaryTreeExtension.Template.Mixin<BinaryTree, T0> {
        }
    }
    namespace HKT {
        interface Static<BinaryTree extends NAryTree.Kind, T0 = T.Any> {
            static: HKT.Static<BinaryTree, T0>;
            ES6: HKT.Static<BinaryTree, T0> & {
                new <T0>(value: T0): HKT<BinaryTree, T0>;
                <T0>(value: T0): void;
            };
            clone: () => Static<BinaryTree, T0>['ES6'];
            is: (target: T.Any) => target is HKT<BinaryTree, T.Any>;
            hof: BinaryTreeExtension.HigherOrderFunctions;
        }
        interface Constructor<BinaryTree extends NAryTree.Kind> extends HKT.Static<BinaryTree> {
            <T0>(): $.Class<HKT<BinaryTree, T0>, [value: T0]> & HKT.Static<BinaryTree, T0>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'BinaryTreeExtension_Height_Rotation'> {
    }
    interface Constructor extends HKT.Constructor<'BinaryTreeExtension_Height_Rotation'> {
    }
    interface Class extends Constructor {
    }
}
declare let BinaryTreeExtensionMixin: <BinaryTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<BinaryTreeExtension.Template.Mixin<BinaryTree, T0>, BinaryTreeExtension.Template.Super<BinaryTree, T0>>;
declare let BinaryTreeExtensionMixinPlus: <BinaryTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<BinaryTreeExtension.Template.MixinPlus<BinaryTree, T0>, NAryTree.Template.Super<BinaryTree, T0>>;
declare let BinaryTreeExtension: BinaryTreeExtension.Class;
interface BinaryTreeExtension<T0> extends BinaryTreeExtension.Template<'BinaryTreeExtension_Height_Rotation', T0> {
}
export { BinaryTreeExtension as BinaryTreeExtension_Height_Rotation, BinaryTreeExtensionMixin as BinaryTreeExtension_Height_Rotation_Mixin, BinaryTreeExtensionMixinPlus as BinaryTreeExtension_Height_Rotation_MixinPlus, BinaryTreeExtensionInternalKeys as BinaryTreeExtension_Height_Rotation_InternalKeys, };
export default BinaryTreeExtension;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
        interface KindToHKT<T0> {
            'BinaryTreeExtension_Height_Rotation T0': BinaryTreeExtension<T0>;
            'BinaryTreeExtension_Height_Rotation': BinaryTreeExtension<T0>;
        }
    }
}
