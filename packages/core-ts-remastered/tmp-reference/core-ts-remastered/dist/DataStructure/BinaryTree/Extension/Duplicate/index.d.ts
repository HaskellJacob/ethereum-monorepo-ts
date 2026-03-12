import { BinaryTreeExtension_Duplicate } from 'lib/DataStructure/BinaryTree/Extension/Duplicate/BinaryTreeExtension_Duplicate';
import { Fluent } from 'lib/DataStructure/Fluent';
import * as T from 'lib/Type';
declare namespace BinaryTreeExtension_Duplicate_ES6 {
    interface Template<TValue, TBinaryTree extends BinaryTreeExtension_Duplicate.Class<TValue> & Fluent.Class> extends BinaryTreeExtension_Duplicate.Template<TValue, TBinaryTree>, BinaryTreeExtension_Duplicate.Base.Template<TValue, TBinaryTree>, Fluent.Template<TBinaryTree>, Fluent.Base.Template<TBinaryTree> {
    }
}
interface BinaryTreeExtension_Duplicate_ES6<TValue = T.Any> extends BinaryTreeExtension_Duplicate_ES6.Template<TValue, BinaryTreeExtension_Duplicate_ES6<TValue>> {
}
declare class BinaryTreeExtension_Duplicate_ES6<TValue> {
    constructor(value: TValue);
    static clone: () => typeof BinaryTreeExtension_Duplicate_ES6;
    static mutate: (callback: (BinaryTree: typeof BinaryTreeExtension_Duplicate_ES6) => void) => typeof BinaryTreeExtension_Duplicate_ES6;
}
export * from 'lib/DataStructure/BinaryTree/Extension/Duplicate/BinaryTreeExtension_Duplicate';
export { BinaryTreeExtension_Duplicate_ES6 };
