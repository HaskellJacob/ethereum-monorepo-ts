import { BinaryTreeExtension_Rotation } from 'lib/DataStructure/BinaryTree/Extension/Rotation/BinaryTreeExtension_Rotation';
import { Fluent } from 'lib/DataStructure/Fluent';
import * as T from 'lib/Type';
declare namespace BinaryTreeExtension_Rotation_ES6 {
    interface Template<TValue, TBinaryTree extends BinaryTreeExtension_Rotation.Class<TValue> & Fluent.Class> extends BinaryTreeExtension_Rotation.Template<TValue, TBinaryTree>, BinaryTreeExtension_Rotation.Base.Template<TValue, TBinaryTree>, Fluent.Template<TBinaryTree>, Fluent.Base.Template<TBinaryTree> {
    }
}
interface BinaryTreeExtension_Rotation_ES6<TValue = T.Any> extends BinaryTreeExtension_Rotation_ES6.Template<TValue, BinaryTreeExtension_Rotation_ES6<TValue>> {
}
declare class BinaryTreeExtension_Rotation_ES6<TValue> {
    constructor(value: TValue);
    static clone: () => typeof BinaryTreeExtension_Rotation_ES6;
    static mutate: (callback: (BinaryTree: typeof BinaryTreeExtension_Rotation_ES6) => void) => typeof BinaryTreeExtension_Rotation_ES6;
}
export * from 'lib/DataStructure/BinaryTree/Extension/Rotation/BinaryTreeExtension_Rotation';
export { BinaryTreeExtension_Rotation_ES6 };
