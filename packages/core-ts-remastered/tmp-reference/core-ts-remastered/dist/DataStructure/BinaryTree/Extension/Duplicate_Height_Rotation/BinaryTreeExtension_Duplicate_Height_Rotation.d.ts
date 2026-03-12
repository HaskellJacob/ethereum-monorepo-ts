import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
import { BinaryTree } from 'lib/DataStructure/BinaryTree/BinaryTree';
import { BinaryTreeExtension_Duplicate } from 'lib/DataStructure/BinaryTree/Extension/Duplicate/BinaryTreeExtension_Duplicate';
import { BinaryTreeExtension_Height_Rotation } from 'lib/DataStructure/BinaryTree/Extension/Height_Rotation/BinaryTreeExtension_Height_Rotation';
interface BinaryTreeExtension_Duplicate_Height_Rotation_Symbols {
    readonly BinaryTreeExtension_Duplicate_Height_Rotation: unique symbol;
    readonly TValue: unique symbol;
}
declare const BinaryTreeExtension_Duplicate_Height_Rotation_Symbols: BinaryTreeExtension_Duplicate_Height_Rotation_Symbols;
declare let _: BinaryTreeExtension_Duplicate_Height_Rotation_Symbols;
declare namespace BinaryTreeExtension_Duplicate_Height_Rotation {
    interface Class<TValue> extends BinaryTreeExtension_Duplicate.Class<TValue>, BinaryTreeExtension_Height_Rotation.Class<TValue> {
        [_.BinaryTreeExtension_Duplicate_Height_Rotation]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TBinaryTreeExtension extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> extends BinaryTreeExtension_Duplicate_Height_Rotation.Class<TValue>, BinaryTreeExtension_Duplicate.Template<TValue, TBinaryTreeExtension>, BinaryTreeExtension_Height_Rotation.Template<TValue, TBinaryTreeExtension> {
    }
    type Constructor = <TValue = T.Any>() => C.Class<BinaryTreeExtension_Duplicate_Height_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
    interface Static {
    }
    namespace Base {
        interface Template0<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends BinaryTreeExtension_Duplicate.Template<TValue, TBinaryTree>, BinaryTreeExtension_Duplicate.Base.Template<TValue, TBinaryTree> {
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
interface BinaryTreeExtension_Duplicate_Height_Rotation<TValue = T.Any> extends BinaryTreeExtension_Duplicate_Height_Rotation.Template<TValue, BinaryTreeExtension_Duplicate_Height_Rotation<TValue>>, BinaryTreeExtension_Duplicate_Height_Rotation.Base.Template<TValue, BinaryTreeExtension_Duplicate_Height_Rotation<TValue>>, Fluent.Template<BinaryTreeExtension_Duplicate_Height_Rotation<TValue>>, Fluent.Base.Template<BinaryTreeExtension_Duplicate_Height_Rotation<TValue>> {
}
declare let BinaryTreeExtension_Duplicate_Height_Rotation_Mixin: <TValue>() => C.Mixin<C.Class<BinaryTreeExtension_Duplicate_Height_Rotation<TValue>, any[]>, C.Class<BinaryTreeExtension_Duplicate_Height_Rotation.Base0<TValue>, any[]> | C.Class<BinaryTreeExtension_Duplicate_Height_Rotation.Base1<TValue>, any[]>>;
declare let BinaryTreeExtension_Duplicate_Height_Rotation: BinaryTreeExtension_Duplicate_Height_Rotation.Constructor & BinaryTreeExtension_Duplicate_Height_Rotation.Static;
export { BinaryTreeExtension_Duplicate_Height_Rotation, BinaryTreeExtension_Duplicate_Height_Rotation_Mixin, BinaryTreeExtension_Duplicate_Height_Rotation_Symbols };
