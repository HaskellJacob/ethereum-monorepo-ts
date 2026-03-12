import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
import { BinaryTree } from 'lib/DataStructure/BinaryTree/BinaryTree';
interface BinaryTreeExtension_Height_Symbols {
    readonly BinaryTreeExtension_Height: unique symbol;
    readonly TValue: unique symbol;
    readonly height: unique symbol;
    readonly updateHeight: unique symbol;
    readonly updateAncestralHeight: unique symbol;
}
declare const BinaryTreeExtension_Height_Symbols: BinaryTreeExtension_Height_Symbols;
declare let _: BinaryTreeExtension_Height_Symbols;
declare namespace BinaryTreeExtension_Height {
    interface Class<TValue> extends BinaryTree.Class<TValue> {
        [_.BinaryTreeExtension_Height]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TBinaryTreeExtension extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> extends BinaryTreeExtension_Height.Class<TValue>, BinaryTree.Template<TValue, TBinaryTreeExtension> {
        [_.height]: T.Int;
        [_.updateHeight]: (this: TBinaryTreeExtension) => void;
        [_.updateAncestralHeight]: (this: TBinaryTreeExtension) => void;
    }
    type Constructor = <TValue = T.Any>() => C.Class<BinaryTreeExtension_Height<TValue>> & C.Class<{}, [value: TValue]>;
    interface Static {
        height: (tree: BinaryTreeExtension_Height | null) => T.Int;
    }
    namespace Base {
        interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends BinaryTree.Template<TValue, TBinaryTree>, BinaryTree.Base.Template<TValue, TBinaryTree> {
        }
    }
    interface Base<TValue> extends Base.Template<TValue> {
    }
}
interface BinaryTreeExtension_Height<TValue = T.Any> extends BinaryTreeExtension_Height.Template<TValue, BinaryTreeExtension_Height<TValue>>, BinaryTreeExtension_Height.Base.Template<TValue, BinaryTreeExtension_Height<TValue>>, Fluent.Template<BinaryTreeExtension_Height<TValue>>, Fluent.Base.Template<BinaryTreeExtension_Height<TValue>> {
}
declare let BinaryTreeExtension_Height_Mixin: <TValue>() => C.Mixin<C.Class<BinaryTreeExtension_Height<TValue>, any[]>, C.Class<BinaryTreeExtension_Height.Base<TValue>, any[]>>;
declare let BinaryTreeExtension_Height: BinaryTreeExtension_Height.Constructor & BinaryTreeExtension_Height.Static;
export { BinaryTreeExtension_Height, BinaryTreeExtension_Height_Mixin, BinaryTreeExtension_Height_Symbols };
