import * as T from 'lib/type';
import * as $ from 'lib/$';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
import { BinaryTreeExtension_Duplication } from 'lib/data-structure/BinaryTree/Extension/Duplication/impl';
import { AVLTree } from 'lib/data-structure/AVLTree/impl';
import { CallMethod } from 'lib/data-structure/common';
interface AVLTreeExtensionInternalKeys {
    readonly AVLTreeExtension_Duplication: unique symbol;
}
declare const AVLTreeExtensionInternalKeys: AVLTreeExtensionInternalKeys;
declare let _: AVLTreeExtensionInternalKeys;
declare namespace AVLTreeExtension {
    type HKT<AVLTree extends NAryTree.Kind, T0> = NAryTree.HKT<AVLTree, T0>;
    interface Template<AVLTree extends NAryTree.Kind, T0> extends AVLTreeExtension.Template.Super<AVLTree, T0>, AVLTreeExtension.Template.Mixin<AVLTree, T0> {
    }
    namespace Template {
        interface Mixin<AVLTree extends NAryTree.Kind, T0> {
            [_.AVLTreeExtension_Duplication]: true;
            AVLTreeExtension_Duplication: (CallMethod<(<TKey extends keyof Mixin<AVLTree, T0>>(key: TKey) => Mixin<AVLTree, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<AVLTree, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<AVLTree, T0>;
            });
            newNAryTree: (value: T0) => HKT<AVLTree, T0>;
            clone: () => HKT<AVLTree, T0>;
        }
        interface Super<AVLTree extends NAryTree.Kind, T0> extends AVLTree.Template<AVLTree, T0>, BinaryTreeExtension_Duplication.Template<AVLTree, T0> {
        }
        interface MixinPlus<AVLTree extends NAryTree.Kind, T0> extends AVLTree.Template.MixinPlus<AVLTree, T0>, BinaryTreeExtension_Duplication.Template.Mixin<AVLTree, T0>, AVLTreeExtension.Template.Mixin<AVLTree, T0> {
        }
    }
    namespace HKT {
        interface Static<AVLTree extends NAryTree.Kind, T0 = T.Any> {
            static: HKT.Static<AVLTree, T0>;
            ES6: HKT.Static<AVLTree, T0> & {
                new <T0>(value: T0): HKT<AVLTree, T0>;
                <T0>(value: T0): void;
            };
            clone: () => Static<AVLTree, T0>['ES6'];
            is: (target: T.Any) => target is HKT<AVLTree, T.Any>;
            hof: AVLTreeExtension.HigherOrderFunctions;
        }
        interface Constructor<AVLTree extends NAryTree.Kind> extends HKT.Static<AVLTree> {
            <T0>(): $.Class<HKT<AVLTree, T0>, [value: T0]> & HKT.Static<AVLTree, T0>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'AVLTreeExtension_Duplication'> {
    }
    interface Constructor extends HKT.Constructor<'AVLTreeExtension_Duplication'> {
    }
    interface Class extends Constructor {
    }
}
declare let AVLTreeExtensionMixin: <AVLTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<AVLTreeExtension.Template.Mixin<AVLTree, T0>, AVLTreeExtension.Template.Super<AVLTree, T0>>;
declare let AVLTreeExtensionMixinPlus: <AVLTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<AVLTreeExtension.Template.MixinPlus<AVLTree, T0>, NAryTree.Template.Super<AVLTree, T0>>;
declare let AVLTreeExtension: AVLTreeExtension.Class;
interface AVLTreeExtension<T0> extends AVLTreeExtension.Template<'AVLTreeExtension_Duplication', T0> {
}
export { AVLTreeExtension as AVLTreeExtension_Duplication, AVLTreeExtensionMixin as AVLTreeExtension_Duplication_Mixin, AVLTreeExtensionMixinPlus as AVLTreeExtension_Duplication_MixinPlus, AVLTreeExtensionInternalKeys as AVLTreeExtension_Duplication_InternalKeys, };
export default AVLTreeExtension;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
        interface KindToHKT<T0> {
            'AVLTreeExtension_Duplication T0': AVLTreeExtension<T0>;
            'AVLTreeExtension_Duplication': AVLTreeExtension<T0>;
        }
    }
}
