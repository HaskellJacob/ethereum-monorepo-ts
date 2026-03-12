import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as D from 'lib/DataStructure';
import { OrderedMap } from '../OrderedMap';
interface AVLTreeAdaptorSymbols {
    readonly AVLTreeAdaptor: unique symbol;
    readonly tree: unique symbol;
    readonly size: unique symbol;
    readonly instantiationCount: unique symbol;
}
declare const AVLTreeAdaptorSymbols: AVLTreeAdaptorSymbols;
declare let _: AVLTreeAdaptorSymbols;
declare namespace AVLTreeAdaptor {
    interface Class extends OrderedMap.Adaptor.Class {
        [_.AVLTreeAdaptor]: true;
    }
    interface Template<TKey, TValue, TAdaptor extends AVLTreeAdaptor.Class = AVLTreeAdaptor.Class> extends AVLTreeAdaptor.Class, OrderedMap.Adaptor.Template<TKey, TValue, TAdaptor> {
        [_.tree]: D.AVLTree<[TKey, TValue]> | null;
        [_.size]: T.Int;
        equal: C.StrictWeakOrdering<TKey>;
    }
    type Constructor = <TKey, TValue>() => C.Class<AVLTreeAdaptor<TKey, TValue>, []>;
}
interface AVLTreeAdaptor<TKey, TValue> extends AVLTreeAdaptor.Template<TKey, TValue, AVLTreeAdaptor<TKey, TValue>> {
}
declare let AVLTreeAdaptor: AVLTreeAdaptor.Constructor;
export { AVLTreeAdaptor, AVLTreeAdaptorSymbols };
