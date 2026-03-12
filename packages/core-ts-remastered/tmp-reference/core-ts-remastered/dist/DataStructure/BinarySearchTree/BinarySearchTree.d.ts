import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
import { BinaryTree } from 'lib/DataStructure/BinaryTree/BinaryTree';
interface BinarySearchTreeSymbols {
    readonly BinarySearchTree: unique symbol;
    readonly TValue: unique symbol;
    readonly less: unique symbol;
}
declare const BinarySearchTreeSymbols: BinarySearchTreeSymbols;
declare let _: BinarySearchTreeSymbols;
declare namespace BinarySearchTree {
    interface Class<TValue> extends BinaryTree.Class<TValue> {
        [_.BinarySearchTree]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TBinarySearchTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> extends BinarySearchTree.Class<TValue>, BinaryTree.Template<TValue, TBinarySearchTree> {
        less: C.StrictWeakOrdering<TValue>;
        insert: (this: TBinarySearchTree, value: TValue) => [insertedTree: TBinarySearchTree][0];
        remove: (this: TBinarySearchTree, value: TValue) => [removedTree: TBinarySearchTree | null][0];
        find: (this: TBinarySearchTree, value: TValue) => [subtree: TBinarySearchTree | null][0];
        findClosest: (this: TBinarySearchTree, value: TValue) => [subtree: TBinarySearchTree][0];
        min: (this: TBinarySearchTree) => TBinarySearchTree;
        max: (this: TBinarySearchTree) => TBinarySearchTree;
        successor: (this: TBinarySearchTree) => TBinarySearchTree | null;
        predecessor: (this: TBinarySearchTree) => TBinarySearchTree | null;
        validateBST: (this: TBinarySearchTree, method?: 'naive' | 'efficient_lowerUpperLimits' | 'efficient_inorderTraverse') => [isValid: T.Bool][0];
        equal: (this: TBinarySearchTree, another: TBinarySearchTree) => T.Bool;
        inorderEqual: (this: TBinarySearchTree, another: TBinarySearchTree) => T.Bool;
        preorderEqual: (this: TBinarySearchTree, another: TBinarySearchTree) => T.Bool;
        postorderEqual: (this: TBinarySearchTree, another: TBinarySearchTree) => T.Bool;
        shallowEqual: (this: TBinarySearchTree, another: TBinarySearchTree) => T.Bool;
        compare: ((this: TBinarySearchTree, another: TBinarySearchTree, begin: (tree: TBinarySearchTree) => TBinarySearchTree, next: (tree: TBinarySearchTree) => TBinarySearchTree | null, compare: (tree0: TBinarySearchTree, tree1: TBinarySearchTree) => T.Bool) => T.Bool);
    }
    type Constructor = <TValue = T.Any>() => C.Class<BinarySearchTree<TValue>> & C.Class<{}, [value: TValue]>;
    interface Static {
    }
    namespace Base {
        interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> extends BinaryTree.Template<TValue, TBinaryTree>, BinaryTree.Base.Template<TValue, TBinaryTree> {
        }
    }
    interface Base<TValue> extends Base.Template<TValue> {
    }
}
interface BinarySearchTree<TValue> extends BinarySearchTree.Template<TValue, BinarySearchTree<TValue>>, BinarySearchTree.Base.Template<TValue, BinarySearchTree<TValue>>, Fluent.Template<BinarySearchTree<TValue>>, Fluent.Base.Template<BinarySearchTree<TValue>> {
}
declare let BinarySearchTreeMixin: <TValue>() => C.Mixin<C.Class<BinarySearchTree<TValue>, any[]>, C.Class<BinaryTree.Base<TValue>, any[]>>;
declare let BinarySearchTree: BinarySearchTree.Constructor & BinarySearchTree.Static;
export { BinarySearchTree, BinarySearchTreeMixin, BinarySearchTreeSymbols };
