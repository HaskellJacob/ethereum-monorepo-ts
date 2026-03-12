import * as T from 'lib/type';
import * as $ from 'lib/$';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
import { BinarySearchTreeExtension_Height_Rotation } from 'lib/data-structure/BinarySearchTree/Extension/Height_Rotation/impl';
import { CallMethod } from 'lib/data-structure/common';
interface AVLTreeInternalKeys {
    readonly AVLTree: unique symbol;
}
declare const AVLTreeInternalKeys: AVLTreeInternalKeys;
declare let _: AVLTreeInternalKeys;
declare namespace AVLTree {
    type HKT<AVLTree extends NAryTree.Kind, T0> = NAryTree.HKT<AVLTree, T0>;
    interface Template<AVLTree extends NAryTree.Kind, T0> extends AVLTree.Template.Super<AVLTree, T0>, AVLTree.Template.Mixin<AVLTree, T0> {
    }
    namespace Template {
        interface Mixin<AVLTree extends NAryTree.Kind, T0> {
            [_.AVLTree]: true;
            AVLTree: (CallMethod<(<TKey extends keyof Mixin<AVLTree, T0>>(key: TKey) => Mixin<AVLTree, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<AVLTree, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<AVLTree, T0>;
            });
            newNAryTree: (value: T0) => HKT<AVLTree, T0>;
            clone: () => HKT<AVLTree, T0>;
            balanceFactor: () => [balanceFactor: T.Int][0];
            balance: () => void;
            validateHeight: () => [isValid: T.Bool][0];
            validateBalance: () => [isValid: T.Bool][0];
            isBalanced: (onEncounterImbalance?: (tree: HKT<AVLTree, T0>) => void) => T.Bool;
        }
        interface Super<AVLTree extends NAryTree.Kind, T0> extends BinarySearchTreeExtension_Height_Rotation.Template<AVLTree, T0> {
        }
        interface MixinPlus<AVLTree extends NAryTree.Kind, T0> extends BinarySearchTreeExtension_Height_Rotation.Template.MixinPlus<AVLTree, T0>, AVLTree.Template.Mixin<AVLTree, T0> {
        }
    }
    namespace HKT {
        interface Static<AVLTree extends NAryTree.Kind, T0 = T.Any> {
            static: HKT.Static<AVLTree, T0>;
            ES6: HKT.Static<AVLTree, T0> & {
                new <T0>(value: T0): HKT<AVLTree, T0>;
                <T0>(value: T0): void;
            };
            clone: () => ($.Class<HKT<AVLTree, T0>, [value: T0]> & HKT.Static<AVLTree, T0>);
            is: (target: T.Any) => target is HKT<AVLTree, T.Any>;
            hof: AVLTree.HigherOrderFunctions;
        }
        interface Constructor<AVLTree extends NAryTree.Kind> extends HKT.Static<AVLTree> {
            <T0>(): $.Class<HKT<AVLTree, T0>, [value: T0]> & HKT.Static<AVLTree, T0>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'AVLTree'> {
    }
    interface Constructor extends HKT.Constructor<'AVLTree'> {
    }
    interface Class extends Constructor {
    }
}
declare let AVLTreeMixin: <AVLTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<AVLTree.Template.Mixin<AVLTree, T0>, AVLTree.Template.Super<AVLTree, T0>>;
declare let AVLTreeMixinPlus: <AVLTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<AVLTree.Template.MixinPlus<AVLTree, T0>, NAryTree.Template.Super<AVLTree, T0>>;
declare let AVLTree: AVLTree.Class;
interface AVLTree<T0> extends AVLTree.Template<'AVLTree', T0> {
}
export { AVLTree, AVLTreeMixin, AVLTreeMixinPlus, AVLTreeInternalKeys, };
export default AVLTree;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
        interface KindToHKT<T0> {
            'AVLTree T0': AVLTree<T0>;
            'AVLTree': AVLTree<T0>;
        }
    }
}
