import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
import { BinaryTree } from 'lib/DataStructure/BinaryTree/BinaryTree';
import { BinarySearchTree } from 'lib/DataStructure/BinarySearchTree/BinarySearchTree';
import { BinaryTreeExtension_Height_Rotation } from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation/BinaryTreeExtension_Height_Rotation';
interface BinarySearchTreeExtension_Height_Rotation_Symbols {
    readonly BinarySearchTreeExtension_Height_Rotation: unique symbol;
    readonly TValue: unique symbol;
}
declare const BinarySearchTreeExtension_Height_Rotation_Symbols: BinarySearchTreeExtension_Height_Rotation_Symbols;
declare let _: BinarySearchTreeExtension_Height_Rotation_Symbols;
declare namespace BinarySearchTreeExtension_Height_Rotation {
    interface Class<TValue> extends BinarySearchTree.Class<TValue>, BinaryTreeExtension_Height_Rotation.Class<TValue> {
        [_.BinarySearchTreeExtension_Height_Rotation]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TBinarySearchTree extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> extends BinarySearchTreeExtension_Height_Rotation.Class<TValue>, BinarySearchTree.Template<TValue, TBinarySearchTree>, BinaryTreeExtension_Height_Rotation.Template<TValue, TBinarySearchTree> {
        BinarySearchTreeExtension_Height_Rotation: <TName extends keyof (typeof _)>(this: TBinarySearchTree, name: TName) => Template<TValue, TBinarySearchTree>[(typeof _)[TName]];
    }
    type Constructor = <TValue = T.Any>() => C.Class<BinarySearchTreeExtension_Height_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
    interface Static {
    }
    namespace Base {
        interface Template0<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends BinarySearchTree.Template<TValue, TBinaryTree>, BinarySearchTree.Base.Template<TValue, TBinaryTree> {
        }
        interface Template1<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends BinaryTreeExtension_Height_Rotation.Template<TValue, TBinaryTree>, BinaryTreeExtension_Height_Rotation.Base.Template<TValue, TBinaryTree> {
        }
        interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends Template0<TValue, TBinaryTree>, Template1<TValue, TBinaryTree> {
        }
    }
    interface Base0<TValue> extends Base.Template0<TValue> {
    }
    interface Base1<TValue> extends Base.Template1<TValue> {
    }
}
interface BinarySearchTreeExtension_Height_Rotation<TValue = T.Any> extends BinarySearchTreeExtension_Height_Rotation.Template<TValue, BinarySearchTreeExtension_Height_Rotation<TValue>>, BinarySearchTreeExtension_Height_Rotation.Base.Template<TValue, BinarySearchTreeExtension_Height_Rotation<TValue>>, Fluent.Template<BinarySearchTreeExtension_Height_Rotation<TValue>>, Fluent.Base.Template<BinarySearchTreeExtension_Height_Rotation<TValue>> {
}
declare let BinarySearchTreeExtension_Height_Rotation_Mixin: <TValue>() => C.Mixin<C.Class<BinarySearchTreeExtension_Height_Rotation<TValue>, any[]>, C.Class<BinarySearchTreeExtension_Height_Rotation.Base0<TValue>, any[]> | C.Class<BinarySearchTreeExtension_Height_Rotation.Base1<TValue>, any[]>>;
declare let BinarySearchTreeExtension_Height_Rotation: BinarySearchTreeExtension_Height_Rotation.Constructor & BinarySearchTreeExtension_Height_Rotation.Static;
export { BinarySearchTreeExtension_Height_Rotation, BinarySearchTreeExtension_Height_Rotation_Mixin, BinarySearchTreeExtension_Height_Rotation_Symbols };
