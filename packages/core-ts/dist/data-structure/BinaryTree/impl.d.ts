import * as T from 'lib/type';
import { $Class } from 'lib/class';
import { $Mixin } from 'lib/mixin';
import { $Fluent_1 } from 'lib/primitive/Fluent/impl';
import { NAryTree } from 'lib/data-structure/NAryTree/impl';
interface BinaryTreeSymbols {
    readonly BinaryTree: unique symbol;
    readonly T0: unique symbol;
    readonly parent: unique symbol;
    readonly left: unique symbol;
    readonly right: unique symbol;
    readonly value: unique symbol;
}
declare const BinaryTreeSymbols: BinaryTreeSymbols;
declare let _: BinaryTreeSymbols;
declare module 'lib/data-structure/NAryTree/impl' {
    namespace NAryTree {
        interface KindToHKT<T0> {
            'BinaryTree': BinaryTree<T0>;
            'BinaryTree T0': BinaryTree<T0>;
        }
    }
}
declare module 'lib/primitive/Fluent/impl' {
    namespace $Fluent_1 {
        interface KindToHKT<T0> {
            'BinaryTree': BinaryTree<T0>;
            'BinaryTree T0': BinaryTree<T0>;
        }
    }
}
declare namespace BinaryTree {
    interface Template<BinaryTree extends NAryTree.Kind, T0> {
        [_.BinaryTree]: true;
        [_.T0]: T0;
        [_.parent]: HKT<BinaryTree, T0> | null;
        [_.left]: HKT<BinaryTree, T0> | null;
        [_.right]: HKT<BinaryTree, T0> | null;
        [_.value]: T0;
        BinaryTree: <TKey extends keyof BinaryTree.Template<BinaryTree, T0>>(key: TKey) => this[TKey];
        _BinaryTree: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => this[(typeof _)[TPrivateKey]];
        setValue: (value: T0) => void;
        setLeft: (left: HKT<BinaryTree, T0> | null) => void;
        setRight: (right: HKT<BinaryTree, T0> | null) => void;
        /**
         * If this is root, this is undetached and the content of this interchanges with that of replacer while this is returned.
         * Otherwise, this is detached and replacer is attached while replacer is returned.
         */
        transplant: (replacer: HKT<BinaryTree, T0> | null) => [replacerOrThis: HKT<BinaryTree, T0> | null][0];
        clone: () => HKT<BinaryTree, T0>;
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
    }
    namespace Super {
        interface Template<BinaryTree extends NAryTree.Kind, T0> extends NAryTree.Sub.Template<BinaryTree, T0> {
        }
    }
    namespace Sub {
        interface Template<BinaryTree extends NAryTree.Kind, T0> extends BinaryTree.Super.Template<BinaryTree, T0>, BinaryTree.Template<BinaryTree, T0> {
        }
    }
    interface Static {
        null: <BinaryTree extends NAryTree.Kind, T0 = T.Any>() => HKT<BinaryTree, T0>;
    }
}
declare let BinaryTree: (<T0>() => $Class<BinaryTree<T0>, [value: T0]>) & $BinaryTree.Static;
interface BinaryTree<T0> extends $Fluent_1.Sub.Template<'BinaryTree', T0>, BinaryTree.Sub.Template<'BinaryTree', T0> {
}
declare let BinaryTreeMixin: <BinaryTree extends keyof NAryTree.KindToHKT<any>, T0>() => $Mixin<$BinaryTree.Template<BinaryTree, T0>, $BinaryTree.Super.Template<BinaryTree, T0>>;
import HKT = NAryTree.HKT;
import $BinaryTree = BinaryTree;
export { BinaryTree, BinaryTreeMixin, BinaryTreeSymbols };
