import { OrderedMultimap } from 'lib/Container/OrderedMultimap/OrderedMultimap';
import { Fluent } from 'lib/DataStructure/Fluent';
declare namespace OrderedMultimapES6 {
    interface Template<TKey, TValue, TOrderedMultimap extends OrderedMultimap.Class & Fluent.Class> extends OrderedMultimap.Template<TKey, TValue, TOrderedMultimap>, Fluent.Template<TOrderedMultimap>, Fluent.Base.Template<TOrderedMultimap> {
    }
}
interface OrderedMultimapES6<TKey, TValue> extends OrderedMultimapES6.Template<TKey, TValue, OrderedMultimapES6<TKey, TValue>> {
}
declare class OrderedMultimapES6<TKey, TValue> {
    constructor();
    static clone: () => typeof OrderedMultimapES6;
    static mutate: (callback: (NAryTree: typeof OrderedMultimapES6) => void) => typeof OrderedMultimapES6;
}
export * from 'lib/Container/OrderedMultimap/OrderedMultimap';
export * as OrderedMultimapAdaptor from 'lib/Container/OrderedMultimap/Adaptor';
export { OrderedMultimapES6 };
