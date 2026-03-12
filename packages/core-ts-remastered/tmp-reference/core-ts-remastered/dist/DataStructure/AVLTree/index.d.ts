import { AVLTree } from 'lib/DataStructure/AVLTree/AVLTree';
import { Fluent } from 'lib/DataStructure/Fluent';
import * as T from 'lib/Type';
declare namespace AVLTreeES6 {
    interface Template<TValue, TAVLTree extends AVLTree.Class<TValue> & Fluent.Class> extends AVLTree.Template<TValue, TAVLTree>, AVLTree.Base.Template<TValue, TAVLTree>, Fluent.Template<TAVLTree>, Fluent.Base.Template<TAVLTree> {
    }
}
interface AVLTreeES6<TValue = T.Any> extends AVLTreeES6.Template<TValue, AVLTreeES6<TValue>> {
}
declare class AVLTreeES6<TValue> {
    constructor(value: TValue);
    static clone: () => typeof AVLTreeES6;
    static mutate: (callback: (BinaryTree: typeof AVLTreeES6) => void) => typeof AVLTreeES6;
}
export * from 'lib/DataStructure/AVLTree/AVLTree';
export { AVLTreeES6 };
export * from 'lib/DataStructure/AVLTree/Extension/Duplicate';
