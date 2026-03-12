import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
import { BinaryTree } from 'lib/DataStructure/BinaryTree/BinaryTree';
import { Vector } from 'lib/DataStructure/Vector';
interface BinaryTreeExtension_Duplicate_Symbols {
    readonly BinaryTreeExtension_Duplicate: unique symbol;
    readonly TValue: unique symbol;
    readonly values: unique symbol;
}
declare const BinaryTreeExtension_Duplicate_Symbols: BinaryTreeExtension_Duplicate_Symbols;
declare let _: BinaryTreeExtension_Duplicate_Symbols;
declare namespace BinaryTreeExtension_Duplicate {
    interface Class<TValue> extends BinaryTree.Class<TValue> {
        [_.BinaryTreeExtension_Duplicate]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TBinaryTreeExtension extends BinaryTree.Class<TValue> = BinaryTree.Class<TValue>> extends BinaryTreeExtension_Duplicate.Class<TValue>, BinaryTree.Template<TValue, TBinaryTreeExtension> {
        BinaryTreeExtension_Duplicate: <TName extends keyof (typeof _)>(this: TBinaryTreeExtension, name: TName) => Template<TValue, TBinaryTreeExtension>[(typeof _)[TName]];
        [_.values]: Vector<TValue>;
    }
    type Constructor = <TValue = T.Any>() => C.Class<BinaryTreeExtension_Duplicate<TValue>> & C.Class<{}, [value: TValue]>;
    interface Static {
    }
    namespace Base {
        interface Template<TValue, TBinaryTree extends BinaryTree.Class<TValue> = BinaryTree<TValue>> extends BinaryTree.Template<TValue, TBinaryTree>, BinaryTree.Base.Template<TValue, TBinaryTree> {
        }
    }
    interface Base<TValue> extends Base.Template<TValue> {
    }
}
interface BinaryTreeExtension_Duplicate<TValue> extends BinaryTreeExtension_Duplicate.Template<TValue, BinaryTreeExtension_Duplicate<TValue>>, BinaryTreeExtension_Duplicate.Base.Template<TValue, BinaryTreeExtension_Duplicate<TValue>>, Fluent.Template<BinaryTreeExtension_Duplicate<TValue>>, Fluent.Base.Template<BinaryTreeExtension_Duplicate<TValue>> {
}
declare let BinaryTreeExtension_Duplicate_Mixin: <TValue>() => C.Mixin<C.Class<BinaryTreeExtension_Duplicate<TValue>, any[]>, C.Class<BinaryTreeExtension_Duplicate.Base<TValue>, any[]>>;
declare let BinaryTreeExtension_Duplicate: BinaryTreeExtension_Duplicate.Constructor & BinaryTreeExtension_Duplicate.Static;
export { BinaryTreeExtension_Duplicate, BinaryTreeExtension_Duplicate_Mixin, BinaryTreeExtension_Duplicate_Symbols };
