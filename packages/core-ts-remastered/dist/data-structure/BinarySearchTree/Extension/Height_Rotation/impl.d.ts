import * as T from 'lib/type';
import * as $ from 'lib/$';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
import { BinaryTreeExtension_Height_Rotation } from 'lib/data-structure/BinaryTree/Extension/Height_Rotation/impl';
import { BinarySearchTree } from 'lib/data-structure/BinarySearchTree/impl';
import { CallMethod } from 'lib/data-structure/common';
interface BinarySearchTreeExtensionInternalKeys {
    readonly BinarySearchTreeExtension_Height_Rotation: unique symbol;
}
declare const BinarySearchTreeExtensionInternalKeys: BinarySearchTreeExtensionInternalKeys;
declare let _: BinarySearchTreeExtensionInternalKeys;
declare namespace BinarySearchTreeExtension {
    type HKT<BinarySearchTree extends NAryTree.Kind, T0> = NAryTree.HKT<BinarySearchTree, T0>;
    interface Template<BinarySearchTree extends NAryTree.Kind, T0> extends BinarySearchTreeExtension.Template.Super<BinarySearchTree, T0>, BinarySearchTreeExtension.Template.Mixin<BinarySearchTree, T0> {
    }
    namespace Template {
        interface Mixin<BinarySearchTree extends NAryTree.Kind, T0> {
            [_.BinarySearchTreeExtension_Height_Rotation]: true;
            BinarySearchTreeExtension_Height_Rotation: (CallMethod<(<TKey extends keyof Mixin<BinarySearchTree, T0>>(key: TKey) => Mixin<BinarySearchTree, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<BinarySearchTree, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<BinarySearchTree, T0>;
            });
            newNAryTree: (value: T0) => HKT<BinarySearchTree, T0>;
            clone: () => HKT<BinarySearchTree, T0>;
        }
        interface Super<BinarySearchTree extends NAryTree.Kind, T0> extends BinarySearchTree.Template<BinarySearchTree, T0>, BinaryTreeExtension_Height_Rotation.Template<BinarySearchTree, T0> {
        }
        interface MixinPlus<BinarySearchTree extends NAryTree.Kind, T0> extends BinaryTreeExtension_Height_Rotation.Template.MixinPlus<BinarySearchTree, T0>, BinarySearchTree.Template.Mixin<BinarySearchTree, T0>, BinarySearchTreeExtension.Template.Mixin<BinarySearchTree, T0> {
        }
    }
    namespace HKT {
        interface Static<BinarySearchTree extends NAryTree.Kind, T0 = T.Any> {
            static: HKT.Static<BinarySearchTree, T0>;
            ES6: HKT.Static<BinarySearchTree, T0> & {
                new <T0>(value: T0): HKT<BinarySearchTree, T0>;
                <T0>(value: T0): void;
            };
            clone: () => Static<BinarySearchTree, T0>['ES6'];
            is: (target: T.Any) => target is HKT<BinarySearchTree, T.Any>;
            hof: BinarySearchTreeExtension.HigherOrderFunctions;
        }
        interface Constructor<BinarySearchTree extends NAryTree.Kind> extends HKT.Static<BinarySearchTree> {
            <T0>(): $.Class<HKT<BinarySearchTree, T0>, [value: T0]> & HKT.Static<BinarySearchTree, T0>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'BinarySearchTreeExtension_Height_Rotation'> {
    }
    interface Constructor extends HKT.Constructor<'BinarySearchTreeExtension_Height_Rotation'> {
    }
    interface Class extends Constructor {
    }
}
declare let BinarySearchTreeExtensionMixin: <BinarySearchTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<BinarySearchTreeExtension.Template.Mixin<BinarySearchTree, T0>, BinarySearchTreeExtension.Template.Super<BinarySearchTree, T0>>;
declare let BinarySearchTreeExtensionMixinPlus: <BinarySearchTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<BinarySearchTreeExtension.Template.MixinPlus<BinarySearchTree, T0>, NAryTree.Template.Super<BinarySearchTree, T0>>;
declare let BinarySearchTreeExtension: BinarySearchTreeExtension.Class;
interface BinarySearchTreeExtension<T0> extends BinarySearchTreeExtension.Template<'BinarySearchTreeExtension_Height_Rotation', T0> {
}
export { BinarySearchTreeExtension as BinarySearchTreeExtension_Height_Rotation, BinarySearchTreeExtensionMixin as BinarySearchTreeExtension_Height_Rotation_Mixin, BinarySearchTreeExtensionMixinPlus as BinarySearchTreeExtension_Height_Rotation_MixinPlus, BinarySearchTreeExtensionInternalKeys as BinarySearchTreeExtension_Height_Rotation_InternalKeys, };
export default BinarySearchTreeExtension;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
        interface KindToHKT<T0> {
            'BinarySearchTreeExtension_Height_Rotation T0': BinarySearchTreeExtension<T0>;
            'BinarySearchTreeExtension_Height_Rotation': BinarySearchTreeExtension<T0>;
        }
    }
}
