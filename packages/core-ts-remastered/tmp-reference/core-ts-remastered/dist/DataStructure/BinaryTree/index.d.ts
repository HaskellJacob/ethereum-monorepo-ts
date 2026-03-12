import { BinaryTree } from 'lib/DataStructure/BinaryTree/BinaryTree';
import { Fluent } from 'lib/DataStructure/Fluent';
import * as T from 'lib/Type';
import * as C from 'lib/Common';
declare namespace BinaryTreeES6 {
    interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> & Fluent.Class> extends BinaryTree.Template<TValue, TBinaryTree>, BinaryTree.Base.Template<TValue, TBinaryTree>, Fluent.Template<TBinaryTree>, Fluent.Base.Template<TBinaryTree> {
    }
}
interface BinaryTreeES6<TValue = T.Any> extends BinaryTreeES6.Template<TValue, BinaryTreeES6<TValue>> {
}
declare class BinaryTreeES6<TValue> {
    constructor(value: TValue);
    static clone: () => typeof BinaryTreeES6;
    static mutate: (callback: (BinaryTree: typeof BinaryTreeES6) => void) => typeof BinaryTreeES6;
    static identity: <TBinaryTreeClass extends C.Constructor<BinaryTree.Template<T.Any>>>(BinaryTree: TBinaryTreeClass) => TBinaryTreeClass;
}
export * from 'lib/DataStructure/BinaryTree/BinaryTree';
export { BinaryTreeES6 };
export * from 'lib/DataStructure/BinaryTree/Extension/Duplicate';
export * from 'lib/DataStructure/BinaryTree/Extension/Height';
export * from 'lib/DataStructure/BinaryTree/Extension/Rotation';
export * from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation';
export * from 'lib/DataStructure/BinaryTree/Extension/Duplicate_Height_Rotation';
