import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as D from 'lib/DataStructure';
interface OrderedMultimapSymbols {
    readonly OrderedMultimap: unique symbol;
    readonly OrderedMultimapAdaptor: unique symbol;
}
declare const OrderedMultimapSymbols: OrderedMultimapSymbols;
declare const _: OrderedMultimapSymbols;
declare namespace OrderedMultimap {
    interface Class extends OrderedMultimap.Adaptor.Class {
        [_.OrderedMultimap]: true;
    }
    interface Template<TKey, TValue, TOrderedMap extends OrderedMultimap.Class = OrderedMultimap.Class> extends OrderedMultimap.Class, OrderedMultimap.Adaptor.Template<TKey, TValue, TOrderedMap> {
        adaptor: Adaptor.Template<TKey, TValue>;
    }
    namespace Adaptor {
        interface Class {
            [_.OrderedMultimapAdaptor]: true;
        }
        interface Template<TKey, TValue, TAdaptor extends OrderedMultimap.Adaptor.Class = OrderedMultimap.Adaptor.Class> extends OrderedMultimap.Adaptor.Class {
            less: C.StrictWeakOrdering<TKey>;
            get: (this: TAdaptor, key: TKey) => TValue[];
            put: (this: TAdaptor, key: TKey, value: TValue) => void;
            delete: (this: TAdaptor, key: TKey) => [deletedValues: TValue[]][0];
            size: (this: TAdaptor) => T.Int;
            forEach: (this: TAdaptor, callback: (key: TKey, value: TValue) => void) => void;
        }
    }
    type Constructor = <TKey, TValue>() => C.Class<OrderedMultimap<TKey, TValue>> & C.Class<{}, []>;
    interface Static {
    }
}
interface OrderedMultimap<TKey, TValue> extends OrderedMultimap.Template<TKey, TValue, OrderedMultimap<TKey, TValue>>, D.Fluent.Template<OrderedMultimap<TKey, TValue>> {
}
declare let OrderedMultimap: OrderedMultimap.Constructor & OrderedMultimap.Static;
export { OrderedMultimap, OrderedMultimapSymbols };
