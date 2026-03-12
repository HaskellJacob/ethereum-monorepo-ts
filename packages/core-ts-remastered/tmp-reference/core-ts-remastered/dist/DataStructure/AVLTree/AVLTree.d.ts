import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
import { BinaryTree } from 'lib/DataStructure/BinaryTree/BinaryTree';
import { BinarySearchTreeExtension_Height_Rotation } from 'lib/DataStructure/BinarySearchTree/Extension/Height_Rotation/BinarySearchTreeExtension_Height_Rotation';
interface AVLTreeSymbols {
    readonly AVLTree: unique symbol;
    readonly TValue: unique symbol;
}
declare const AVLTreeSymbols: AVLTreeSymbols;
declare let _: AVLTreeSymbols;
declare namespace AVLTree {
    interface Class<TValue> extends BinarySearchTreeExtension_Height_Rotation.Class<TValue> {
        [_.AVLTree]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TAVLTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> extends AVLTree.Class<TValue>, BinarySearchTreeExtension_Height_Rotation.Template<TValue, TAVLTree> {
        AVLTree: <TName extends keyof (typeof _)>(this: TAVLTree, name: TName) => Template<TValue, TAVLTree>[(typeof _)[TName]];
        balanceFactor: (this: TAVLTree) => [balanceFactor: T.Int][0];
        balance: (this: TAVLTree) => void;
        validateHeight: (this: TAVLTree) => [isValid: T.Bool][0];
        validateBalance: (this: TAVLTree) => [isValid: T.Bool][0];
        isBalanced: (this: TAVLTree, onEncounterImbalance?: (tree: TAVLTree) => void) => T.Bool;
    }
    type Constructor = <TValue = T.Any>() => C.Class<AVLTree<TValue>> & C.Class<{}, [value: TValue]>;
    interface Static {
    }
    namespace Base {
        interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends BinarySearchTreeExtension_Height_Rotation.Template<TValue, TBinaryTree>, BinarySearchTreeExtension_Height_Rotation.Base.Template<TValue, TBinaryTree> {
        }
    }
    interface Base<TValue> extends Base.Template<TValue> {
    }
}
interface AVLTree<TValue = T.Any> extends AVLTree.Template<TValue, AVLTree<TValue>>, AVLTree.Base.Template<TValue, AVLTree<TValue>>, Fluent.Template<AVLTree<TValue>>, Fluent.Base.Template<AVLTree<TValue>> {
}
declare let AVLTreeMixin: <TValue>() => C.Mixin<C.Class<AVLTree<TValue>, any[]>, C.Class<AVLTree.Base<TValue>, any[]>>;
declare let AVLTree: AVLTree.Constructor & AVLTree.Static;
export { AVLTree, AVLTreeMixin, AVLTreeSymbols };
