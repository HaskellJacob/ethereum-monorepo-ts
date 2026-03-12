import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
import { BinaryTree } from 'lib/DataStructure/BinaryTree/BinaryTree';
import { AVLTree } from 'lib/DataStructure/AVLTree/AVLTree';
import { BinaryTreeExtension_Duplicate_Height_Rotation } from 'lib/DataStructure/BinaryTree/Extension/Duplicate_Height_Rotation/BinaryTreeExtension_Duplicate_Height_Rotation';
interface AVLTreeExtension_Duplicate_Symbols {
    readonly AVLTreeExtension_Duplicate: unique symbol;
    readonly TValue: unique symbol;
}
declare const AVLTreeExtension_Duplicate_Symbols: AVLTreeExtension_Duplicate_Symbols;
declare let _: AVLTreeExtension_Duplicate_Symbols;
declare namespace AVLTreeExtension_Duplicate {
    interface Class<TValue> extends AVLTree.Class<TValue>, BinaryTreeExtension_Duplicate_Height_Rotation.Class<TValue> {
        [_.AVLTreeExtension_Duplicate]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TAVLTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> extends AVLTreeExtension_Duplicate.Class<TValue>, AVLTree.Template<TValue, TAVLTree>, BinaryTreeExtension_Duplicate_Height_Rotation.Template<TValue, TAVLTree> {
        AVLTreeExtension_Duplicate: <TName extends keyof (typeof _)>(this: TAVLTree, name: TName) => Template<TValue, TAVLTree>[(typeof _)[TName]];
    }
    type Constructor = <TValue = T.Any>() => C.Class<AVLTreeExtension_Duplicate<TValue>> & C.Class<{}, [value: TValue]>;
    interface Static {
    }
    namespace Base {
        interface Template0<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends AVLTree.Template<TValue, TBinaryTree>, AVLTree.Base.Template<TValue, TBinaryTree> {
        }
        interface Template1<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends BinaryTreeExtension_Duplicate_Height_Rotation.Template<TValue, TBinaryTree>, BinaryTreeExtension_Duplicate_Height_Rotation.Base.Template<TValue, TBinaryTree> {
        }
        interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends Template0<TValue, TBinaryTree>, Template1<TValue, TBinaryTree> {
        }
    }
    interface Base0<TValue> extends Base.Template0<TValue> {
    }
    interface Base1<TValue> extends Base.Template1<TValue> {
    }
}
interface AVLTreeExtension_Duplicate<TValue> extends AVLTreeExtension_Duplicate.Template<TValue, AVLTreeExtension_Duplicate<TValue>>, AVLTreeExtension_Duplicate.Base.Template<TValue, AVLTreeExtension_Duplicate<TValue>>, Fluent.Template<AVLTreeExtension_Duplicate<TValue>>, Fluent.Base.Template<AVLTreeExtension_Duplicate<TValue>> {
}
declare let AVLTreeExtension_Duplicate_Mixin: <TValue>() => C.Mixin<C.Class<AVLTreeExtension_Duplicate<TValue>, any[]>, C.Class<AVLTreeExtension_Duplicate.Base0<TValue>, any[]> | C.Class<AVLTreeExtension_Duplicate.Base1<TValue>, any[]>>;
declare let AVLTreeExtension_Duplicate: AVLTreeExtension_Duplicate.Constructor & AVLTreeExtension_Duplicate.Static;
export { AVLTreeExtension_Duplicate, AVLTreeExtension_Duplicate_Mixin, AVLTreeExtension_Duplicate_Symbols };
