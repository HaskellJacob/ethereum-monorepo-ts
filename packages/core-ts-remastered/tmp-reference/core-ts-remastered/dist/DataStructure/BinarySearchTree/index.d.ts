import { BinarySearchTree } from 'lib/DataStructure/BinarySearchTree/BinarySearchTree';
import { Fluent } from 'lib/DataStructure/Fluent';
import * as T from 'lib/Type';
declare namespace BinarySearchTreeES6 {
    interface Template<TValue, TBinaryTree extends BinarySearchTree.Class<TValue> & Fluent.Class> extends BinarySearchTree.Template<TValue, TBinaryTree>, BinarySearchTree.Base.Template<TValue, TBinaryTree>, Fluent.Template<TBinaryTree>, Fluent.Base.Template<TBinaryTree> {
    }
}
interface BinarySearchTreeES6<TValue = T.Any> extends BinarySearchTreeES6.Template<TValue, BinarySearchTreeES6<TValue>> {
}
declare class BinarySearchTreeES6<TValue> {
    constructor(value: TValue);
    static clone: () => typeof BinarySearchTreeES6;
    static mutate: (callback: (BinaryTree: typeof BinarySearchTreeES6) => void) => typeof BinarySearchTreeES6;
}
export * from 'lib/DataStructure/BinarySearchTree/BinarySearchTree';
export { BinarySearchTreeES6 };
