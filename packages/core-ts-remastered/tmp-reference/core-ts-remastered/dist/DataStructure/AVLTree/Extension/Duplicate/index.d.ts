import { AVLTreeExtension_Duplicate } from 'lib/DataStructure/AVLTree/Extension/Duplicate/AVLTreeExtension_Duplicate';
import { Fluent } from 'lib/DataStructure/Fluent';
import * as T from 'lib/Type';
declare namespace AVLTreeExtension_Duplicate_ES6 {
    interface Template<TValue, TAVLTree extends AVLTreeExtension_Duplicate.Class<TValue> & Fluent.Class> extends AVLTreeExtension_Duplicate.Template<TValue, TAVLTree>, AVLTreeExtension_Duplicate.Base.Template<TValue, TAVLTree>, Fluent.Template<TAVLTree>, Fluent.Base.Template<TAVLTree> {
    }
}
interface AVLTreeExtension_Duplicate_ES6<TValue = T.Any> extends AVLTreeExtension_Duplicate_ES6.Template<TValue, AVLTreeExtension_Duplicate_ES6<TValue>> {
}
declare class AVLTreeExtension_Duplicate_ES6<TValue> {
    constructor(value: TValue);
    static clone: () => typeof AVLTreeExtension_Duplicate_ES6;
    static mutate: (callback: (BinaryTree: typeof AVLTreeExtension_Duplicate_ES6) => void) => typeof AVLTreeExtension_Duplicate_ES6;
}
export * from 'lib/DataStructure/AVLTree/Extension/Duplicate/AVLTreeExtension_Duplicate';
export { AVLTreeExtension_Duplicate_ES6 };
