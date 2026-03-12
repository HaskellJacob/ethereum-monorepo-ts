import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
import { NAryTree } from 'lib/DataStructure/NAryTree';
interface BinaryTreeSymbols {
    readonly BinaryTree: unique symbol;
    readonly TValue: unique symbol;
    readonly parent: unique symbol;
    readonly left: unique symbol;
    readonly right: unique symbol;
    readonly value: unique symbol;
}
declare const BinaryTreeSymbols: BinaryTreeSymbols;
declare let _: BinaryTreeSymbols;
declare namespace BinaryTree {
    interface Class<TValue> extends NAryTree.Class {
        [_.BinaryTree]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> extends BinaryTree.Class<TValue>, NAryTree.Template<TBinaryTree> {
        BinaryTree: <TName extends keyof (typeof _)>(this: TBinaryTree, name: TName) => Template<TValue, TBinaryTree>[(typeof _)[TName]];
        [_.parent]: TBinaryTree | null;
        [_.left]: TBinaryTree | null;
        [_.right]: TBinaryTree | null;
        [_.value]: TValue;
        setValue: (this: TBinaryTree, value: TValue) => void;
        setLeft: (this: TBinaryTree, left: TBinaryTree | null) => void;
        setRight: (this: TBinaryTree, right: TBinaryTree | null) => void;
        /**
         * If this is root, this is undetached and the content of this interchanges with that of replacer while this is returned.
         * Otherwise, this is detached and replacer is attached while replacer is returned.
         */
        transplant: (this: TBinaryTree, replacer: TBinaryTree | null) => [replacerOrThis: TBinaryTree | null][0];
        clone: (this: TBinaryTree) => TBinaryTree;
        inorderTraverse: (this: TBinaryTree, callback: (tree: TBinaryTree) => void) => void;
        postorderTraverse: (this: TBinaryTree, callback: (tree: TBinaryTree) => void) => void;
        preorderTraverse: (this: TBinaryTree, callback: (tree: TBinaryTree) => void) => void;
        inorderTraverse_: (this: TBinaryTree, callback: (tree: TBinaryTree) => [doBreak: T.Bool][0]) => [didBreak: T.Bool][0];
        computeHeight: (this: TBinaryTree, callback: (tree: TBinaryTree, height: T.Int) => void) => void;
        inorderSuccessor: (this: TBinaryTree) => TBinaryTree | null;
        inorderPredecessor: (this: TBinaryTree) => TBinaryTree | null;
        inorderMin: (this: TBinaryTree) => TBinaryTree;
        inorderMax: (this: TBinaryTree) => TBinaryTree;
        preorderSuccessor: (this: TBinaryTree) => TBinaryTree | null;
        preorderPredecessor: (this: TBinaryTree) => TBinaryTree | null;
        preorderMin: (this: TBinaryTree) => TBinaryTree;
        preorderMax: (this: TBinaryTree) => TBinaryTree;
        postorderSuccessor: (this: TBinaryTree) => TBinaryTree | null;
        postorderPredecessor: (this: TBinaryTree) => TBinaryTree | null;
        postorderMin: (this: TBinaryTree) => TBinaryTree;
        postorderMax: (this: TBinaryTree) => TBinaryTree;
        deepestLeftmost: (this: TBinaryTree) => TBinaryTree;
        deepestRightmost: (this: TBinaryTree) => TBinaryTree;
        /** the closest non-null right sibling of the ancestor of this */
        closestAscendantRightSibling: (this: TBinaryTree) => TBinaryTree | null;
        /** the closest non-null left sibling of the ancestor of this */
        closestAscendantLeftSibling: (this: TBinaryTree) => TBinaryTree | null;
    }
    type Constructor = <TValue = T.Any>() => C.Class<BinaryTree<TValue>> & C.Class<{}, [value: TValue]>;
    interface Static {
        null: BinaryTree;
        Base: <TValue>() => C.Class<BinaryTree.Base<TValue> & Fluent.Base, [value: TValue]>;
    }
    namespace Base {
        interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends T.Object.Pick<BinaryTree.Template<TValue, TBinaryTree>, typeof _['value']>, NAryTree.Template<TBinaryTree>, NAryTree.Base.Template<TBinaryTree> {
            newBinaryTree: <T0Value>(this: this, value: T0Value) => BinaryTree<T0Value>;
            nullBinaryTree: () => BinaryTree;
        }
    }
    interface Base<TValue> extends Base.Template<TValue> {
    }
}
interface BinaryTree<TValue = T.Any> extends BinaryTree.Template<TValue, BinaryTree<TValue>>, BinaryTree.Base.Template<TValue, BinaryTree<TValue>>, Fluent.Template<BinaryTree<TValue>>, Fluent.Base.Template<BinaryTree<TValue>> {
}
declare let BinaryTreeMixin: <TValue>() => C.Mixin<C.Class<BinaryTree<TValue>, any[]>, C.Class<BinaryTree.Base<TValue>, any[]>>;
declare let BinaryTree: BinaryTree.Constructor & BinaryTree.Static;
export { BinaryTree, BinaryTreeMixin, BinaryTreeSymbols };
