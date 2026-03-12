import { OrderedMap } from 'lib/Container/OrderedMap/OrderedMap';
import { Fluent } from 'lib/DataStructure/Fluent';
declare namespace OrderedMapES6 {
    interface Template<TKey, TValue, TOrderedMap extends OrderedMap.Class & Fluent.Class> extends OrderedMap.Template<TKey, TValue, TOrderedMap>, Fluent.Template<TOrderedMap>, Fluent.Base.Template<TOrderedMap> {
    }
}
interface OrderedMapES6<TKey, TValue> extends OrderedMapES6.Template<TKey, TValue, OrderedMapES6<TKey, TValue>> {
}
declare class OrderedMapES6<TKey, TValue> {
    constructor();
    static clone: () => typeof OrderedMapES6;
    static mutate: (callback: (NAryTree: typeof OrderedMapES6) => void) => typeof OrderedMapES6;
}
export * from 'lib/Container/OrderedMap/OrderedMap';
export * as OrderedMapAdaptor from 'lib/Container/OrderedMap/Adaptor';
export { OrderedMapES6 };
