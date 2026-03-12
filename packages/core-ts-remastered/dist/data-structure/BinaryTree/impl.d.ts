import * as T from 'lib/type';
import * as $ from 'lib/$';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
import { CallMethod } from 'lib/data-structure/common';
interface BinaryTreeInternalKeys {
    readonly BinaryTree: unique symbol;
    readonly parent: unique symbol;
    readonly left: unique symbol;
    readonly right: unique symbol;
    readonly value: unique symbol;
    readonly transplant: unique symbol;
    readonly swapValue: unique symbol;
}
declare const BinaryTreeInternalKeys: BinaryTreeInternalKeys;
declare let _: BinaryTreeInternalKeys;
declare namespace BinaryTree {
    type HKT<BinaryTree extends NAryTree.Kind, T0> = NAryTree.HKT<BinaryTree, T0>;
    interface Template<BinaryTree extends NAryTree.Kind, T0> extends BinaryTree.Template.Super<BinaryTree, T0>, BinaryTree.Template.Mixin<BinaryTree, T0> {
    }
    namespace Template {
        interface Mixin<BinaryTree extends NAryTree.Kind, T0> {
            [_.BinaryTree]: true;
            [_.parent]: HKT<BinaryTree, T0> | null;
            [_.left]: HKT<BinaryTree, T0> | null;
            [_.right]: HKT<BinaryTree, T0> | null;
            [_.value]: T0;
            [_.transplant]: (replacer: HKT<BinaryTree, T0> | null) => [replacerOrThis: HKT<BinaryTree, T0> | null][0];
            [_.swapValue]: (other: HKT<BinaryTree, T0>) => void;
            BinaryTree: (CallMethod<(<TKey extends keyof Mixin<BinaryTree, T0>>(key: TKey) => Mixin<BinaryTree, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<BinaryTree, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<BinaryTree, T0>;
            });
            newNAryTree: (value: T0) => HKT<BinaryTree, T0>;
            clone: () => HKT<BinaryTree, T0>;
            setValue: (value: T0) => void;
            setLeft: (left: HKT<BinaryTree, T0> | null) => void;
            setRight: (right: HKT<BinaryTree, T0> | null) => void;
            /**
             * If this is root, this is not detached and the content of this interchanges with that of replacer while this is returned.
             * Otherwise, this is detached and replacer is attached while replacer is returned.
             */
            transplant: (replacer: HKT<BinaryTree, T0> | null) => [replacerOrThis: HKT<BinaryTree, T0> | null][0];
            inorderTraverse: (callback: (tree: HKT<BinaryTree, T0>) => void) => void;
            postorderTraverse: (callback: (tree: HKT<BinaryTree, T0>) => void) => void;
            preorderTraverse: (callback: (tree: HKT<BinaryTree, T0>) => void) => void;
            inorderTraverse_: (callback: (tree: HKT<BinaryTree, T0>) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
            computeHeight: (callback: (tree: HKT<BinaryTree, T0>, height: T.Int) => void) => void;
            inorderMin: () => HKT<BinaryTree, T0>;
            inorderMax: () => HKT<BinaryTree, T0>;
            inorderSuccessor: () => HKT<BinaryTree, T0> | null;
            inorderPredecessor: () => HKT<BinaryTree, T0> | null;
            preorderMin: () => HKT<BinaryTree, T0>;
            preorderMax: () => HKT<BinaryTree, T0>;
            preorderSuccessor: () => HKT<BinaryTree, T0> | null;
            preorderPredecessor: () => HKT<BinaryTree, T0> | null;
            postorderMin: () => HKT<BinaryTree, T0>;
            postorderMax: () => HKT<BinaryTree, T0>;
            postorderSuccessor: () => HKT<BinaryTree, T0> | null;
            postorderPredecessor: () => HKT<BinaryTree, T0> | null;
            deepestLeftmost: () => HKT<BinaryTree, T0>;
            deepestRightmost: () => HKT<BinaryTree, T0>;
            /** the closest non-null right sibling of the ancestor of this */
            closestAscendantRightSibling: () => HKT<BinaryTree, T0> | null;
            /** the closest non-null left sibling of the ancestor of this */
            closestAscendantLeftSibling: () => HKT<BinaryTree, T0> | null;
            sizeIterator: () => $.Iterator<[size: T.Int, tree: HKT<BinaryTree, T0> | null, depth: T.Int]>;
            iterator: () => $.Iterator<[tree: HKT<BinaryTree, T0> | null][0]>;
            inorderIterator: this['iterator'];
        }
        interface Super<BinaryTree extends NAryTree.Kind, T0> extends NAryTree.Template<BinaryTree, T0> {
        }
        interface MixinPlus<BinaryTree extends NAryTree.Kind, T0> extends NAryTree.Template.Mixin<BinaryTree, T0>, BinaryTree.Template.Mixin<BinaryTree, T0> {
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
            hof: BinaryTree.HigherOrderFunctions;
            null: () => HKT<BinaryTree, T0>;
        }
        interface Constructor<BinaryTree extends NAryTree.Kind> extends HKT.Static<BinaryTree> {
            <T0>(): $.Class<HKT<BinaryTree, T0>, [value: T0]> & HKT.Static<BinaryTree, T0>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'BinaryTree'> {
    }
    interface Constructor extends HKT.Constructor<'BinaryTree'> {
    }
    interface Class extends Constructor {
        _: BinaryTreeInternalKeys;
    }
}
declare let BinaryTreeMixin: <BinaryTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<BinaryTree.Template.Mixin<BinaryTree, T0>, BinaryTree.Template.Super<BinaryTree, T0>>;
declare let BinaryTreeMixinPlus: <BinaryTree extends keyof NAryTree.KindToHKT<any>, T0>() => $.Mixin<BinaryTree.Template.MixinPlus<BinaryTree, T0>, NAryTree.Template.Super<BinaryTree, T0>>;
declare let BinaryTree: BinaryTree.Class;
interface BinaryTree<T0> extends BinaryTree.Template<'BinaryTree', T0> {
}
export { BinaryTree, BinaryTreeMixin, BinaryTreeMixinPlus, BinaryTreeInternalKeys };
export default BinaryTree;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
        interface KindToHKT<T0> {
            'BinaryTree T0': BinaryTree<T0>;
            'BinaryTree': BinaryTree<T0>;
        }
    }
}
