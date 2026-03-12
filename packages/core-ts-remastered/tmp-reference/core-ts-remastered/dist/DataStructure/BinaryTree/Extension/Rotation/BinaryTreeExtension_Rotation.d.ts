import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
import { BinaryTree } from 'lib/DataStructure/BinaryTree/BinaryTree';
interface BinaryTreeExtension_Rotation_Symbols {
    readonly BinaryTreeExtension_Rotation: unique symbol;
    readonly TValue: unique symbol;
    readonly rotateLeft: unique symbol;
    readonly rotateRight: unique symbol;
}
declare const BinaryTreeExtension_Rotation_Symbols: BinaryTreeExtension_Rotation_Symbols;
declare let _: BinaryTreeExtension_Rotation_Symbols;
declare namespace BinaryTreeExtension_Rotation {
    interface Class<TValue> extends BinaryTree.Class<TValue> {
        [_.BinaryTreeExtension_Rotation]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TBinaryTreeExtension extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> extends BinaryTreeExtension_Rotation.Class<TValue>, BinaryTree.Template<TValue, TBinaryTreeExtension> {
        /** p => x => y becomes p => y => x */
        [_.rotateRight]: (this: TBinaryTreeExtension) => [x: TBinaryTreeExtension, y: TBinaryTreeExtension, p: TBinaryTreeExtension | null];
        /** p => x => y becomes p => y => x */
        [_.rotateLeft]: (this: TBinaryTreeExtension) => [x: TBinaryTreeExtension, y: TBinaryTreeExtension, p: TBinaryTreeExtension | null];
        rotateRight: (this: TBinaryTreeExtension) => [newRoot: TBinaryTreeExtension][0];
        rotateLeft: (this: TBinaryTreeExtension) => [newRoot: TBinaryTreeExtension][0];
    }
    type Constructor = <TValue = T.Any>() => C.Class<BinaryTreeExtension_Rotation<TValue>> & C.Class<{}, [value: TValue]>;
    interface Static {
    }
    namespace Base {
        interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends BinaryTree.Template<TValue, TBinaryTree>, BinaryTree.Base.Template<TValue, TBinaryTree> {
        }
    }
    interface Base<TValue> extends Base.Template<TValue> {
    }
}
interface BinaryTreeExtension_Rotation<TValue = T.Any> extends BinaryTreeExtension_Rotation.Template<TValue, BinaryTreeExtension_Rotation<TValue>>, BinaryTreeExtension_Rotation.Base.Template<TValue, BinaryTreeExtension_Rotation<TValue>>, Fluent.Template<BinaryTreeExtension_Rotation<TValue>>, Fluent.Base.Template<BinaryTreeExtension_Rotation<TValue>> {
}
declare let BinaryTreeExtension_Rotation_Mixin: <TValue>() => C.Mixin<C.Class<BinaryTreeExtension_Rotation<TValue>, any[]>, C.Class<BinaryTreeExtension_Rotation.Base<TValue>, any[]>>;
declare let BinaryTreeExtension_Rotation: BinaryTreeExtension_Rotation.Constructor & BinaryTreeExtension_Rotation.Static;
export { BinaryTreeExtension_Rotation, BinaryTreeExtension_Rotation_Mixin, BinaryTreeExtension_Rotation_Symbols };
