import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as D from 'lib/DataStructure';
interface OrderedMapSymbols {
    readonly OrderedMap: unique symbol;
    readonly OrderedMapAdaptor: unique symbol;
}
declare const OrderedMapSymbols: OrderedMapSymbols;
declare const _: OrderedMapSymbols;
declare namespace OrderedMap {
    interface Class extends OrderedMap.Adaptor.Class {
        [_.OrderedMap]: true;
    }
    interface Template<TKey, TValue, TOrderedMap extends OrderedMap.Class = OrderedMap.Class> extends OrderedMap.Class, OrderedMap.Adaptor.Template<TKey, TValue, TOrderedMap> {
        adaptor: Adaptor.Template<TKey, TValue>;
    }
    namespace Adaptor {
        interface Class {
            [_.OrderedMapAdaptor]: true;
        }
        interface Template<TKey, TValue, TAdaptor extends OrderedMap.Adaptor.Class = OrderedMap.Adaptor.Class> extends OrderedMap.Adaptor.Class {
            less: C.StrictWeakOrdering<TKey>;
            get: (this: TAdaptor, key: TKey) => TValue;
            put: (this: TAdaptor, key: TKey, value: TValue) => void;
            delete: (this: TAdaptor, key: TKey) => [deletedValue: TValue | null][0];
            size: (this: TAdaptor) => T.Int;
            forEach: (this: TAdaptor, callback: (key: TKey, value: TValue) => void) => void;
        }
    }
    type Constructor = <TKey, TValue>() => C.Class<OrderedMap<TKey, TValue>> & C.Class<{}, []>;
    interface Static {
    }
}
interface OrderedMap<TKey, TValue> extends OrderedMap.Template<TKey, TValue, OrderedMap<TKey, TValue>>, D.Fluent.Template<OrderedMap<TKey, TValue>> {
}
declare let OrderedMap: OrderedMap.Constructor & OrderedMap.Static;
export { OrderedMap, OrderedMapSymbols };
