import * as T from 'lib/type';
import * as $ from 'lib/$';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
import { BinaryTree } from 'lib/data-structure/BinaryTree/impl';
import { CallMethod } from 'lib/data-structure/common';
interface BinarySearchTreeInternalKeys {
    readonly BinarySearchTree: unique symbol;
    readonly less: unique symbol;
    readonly setNewlyInserted: unique symbol;
}
declare const BinarySearchTreeInternalKeys: BinarySearchTreeInternalKeys;
declare let _: BinarySearchTreeInternalKeys;
declare namespace BinarySearchTree {
    type HKT<BinarySearchTree extends NAryTree.Kind, T0> = NAryTree.HKT<BinarySearchTree, T0>;
    interface Template<BinarySearchTree extends NAryTree.Kind, T0> extends BinarySearchTree.Template.Super<BinarySearchTree, T0>, BinarySearchTree.Template.Mixin<BinarySearchTree, T0> {
    }
    namespace Template {
        interface Mixin<BinarySearchTree extends NAryTree.Kind, T0> {
            [_.BinarySearchTree]: true;
            [_.less]: $.StrictWeakOrdering<T0>;
            [_.setNewlyInserted]: (tree: HKT<BinarySearchTree, T0> | null) => void;
            BinarySearchTree: (CallMethod<(<TKey extends keyof Mixin<BinarySearchTree, T0>>(key: TKey) => Mixin<BinarySearchTree, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<BinarySearchTree, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<BinarySearchTree, T0>;
            });
            newNAryTree: (value: T0) => HKT<BinarySearchTree, T0>;
            clone: () => HKT<BinarySearchTree, T0>;
            less: () => $.StrictWeakOrdering<T0>;
            setLess: (less: $.StrictWeakOrdering<T0>) => void;
            valueWiseLess: this['less'];
            valueWiseEqual: this['less'];
            insert: (value: T0) => [insertedTree: HKT<BinarySearchTree, T0>][0];
            remove: (value: T0) => [removedTree: HKT<BinarySearchTree, T0> | null][0];
            find: (value: T0) => [subtree: HKT<BinarySearchTree, T0> | null][0];
            findClosest: (value: T0) => [subtree: HKT<BinarySearchTree, T0>][0];
            min: () => HKT<BinarySearchTree, T0>;
            max: () => HKT<BinarySearchTree, T0>;
            successor: () => HKT<BinarySearchTree, T0> | null;
            predecessor: () => HKT<BinarySearchTree, T0> | null;
            validateBST: (method?: 'naive' | 'efficient_lowerUpperLimits' | 'efficient_inorderTraverse') => [isValid: T.Bool][0];
            equal: (another: HKT<BinarySearchTree, T0>) => T.Bool;
            inorderEqual: (another: HKT<BinarySearchTree, T0>) => T.Bool;
            preorderEqual: (another: HKT<BinarySearchTree, T0>) => T.Bool;
            postorderEqual: (another: HKT<BinarySearchTree, T0>) => T.Bool;
            shallowEqual: (another: HKT<BinarySearchTree, T0>) => T.Bool;
            compare: ((another: HKT<BinarySearchTree, T0>, begin: (tree: HKT<BinarySearchTree, T0>) => HKT<BinarySearchTree, T0>, next: (tree: HKT<BinarySearchTree, T0>) => HKT<BinarySearchTree, T0> | null, compare: (tree0: HKT<BinarySearchTree, T0>, tree1: HKT<BinarySearchTree, T0>) => T.Bool) => T.Bool);
            findInsertionRange: () => $.Range<T0>;
            isNewlyInserted: () => T.Bool;
        }
        interface Super<BinarySearchTree extends NAryTree.Kind, T0> extends BinaryTree.Template<BinarySearchTree, T0> {
        }
        interface MixinPlus<BinarySearchTree extends NAryTree.Kind, T0> extends NAryTree.Template.Mixin<BinarySearchTree, T0>, BinaryTree.Template.Mixin<BinarySearchTree, T0>, BinarySearchTree.Template.Mixin<BinarySearchTree, T0> {
        }
    }
    namespace HKT {
        interface Static<BinarySearchTree extends NAryTree.Kind, T0> {
            static: HKT.Static<BinarySearchTree, T0>;
            ES6: HKT.Static<BinarySearchTree, T0> & {
                new <T0>(value: T0): HKT<BinarySearchTree, T0>;
                <T0>(value: T0): void;
            };
            clone: () => Static<BinarySearchTree, T0>['ES6'];
            is: (target: T.Any) => target is HKT<BinarySearchTree, T.Any>;
            hof: BinarySearchTree.HigherOrderFunctions;
            getNewlyInserted: () => HKT<BinarySearchTree, T0> | null;
        }
        interface Constructor<BinarySearchTree extends NAryTree.Kind> extends HKT.Static<BinarySearchTree, T.Any> {
            <T0>(): $.Class<HKT<BinarySearchTree, T0>, [value: T0]> & HKT.Static<BinarySearchTree, T0>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'BinarySearchTree', T.Any> {
    }
    interface Constructor extends HKT.Constructor<'BinarySearchTree'> {
    }
    interface Class extends Constructor {
    }
}
declare let BinarySearchTreeMixin: <BinarySearchTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<BinarySearchTree.Template.Mixin<BinarySearchTree, T0>, BinarySearchTree.Template.Super<BinarySearchTree, T0>>;
declare let BinarySearchTreeMixinPlus: <BinarySearchTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<BinarySearchTree.Template.MixinPlus<BinarySearchTree, T0>, NAryTree.Template.Super<BinarySearchTree, T0>>;
declare let BinarySearchTree: BinarySearchTree.Class;
interface BinarySearchTree<T0> extends BinarySearchTree.Template<'BinarySearchTree', T0> {
}
export { BinarySearchTree, BinarySearchTreeMixin, BinarySearchTreeMixinPlus, BinarySearchTreeInternalKeys, };
export default BinarySearchTree;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
        interface KindToHKT<T0> {
            'BinarySearchTree T0': BinarySearchTree<T0>;
            'BinarySearchTree': BinarySearchTree<T0>;
        }
    }
}
