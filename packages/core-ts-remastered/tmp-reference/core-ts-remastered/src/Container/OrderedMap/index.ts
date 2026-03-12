import {OrderedMap} from 'lib/Container/OrderedMap/OrderedMap'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace OrderedMapES6 {
  interface Template<TKey, TValue, TOrderedMap extends OrderedMap.Class & Fluent.Class> 
  extends 
  OrderedMap.Template<TKey, TValue, TOrderedMap>, 
  Fluent.Template<TOrderedMap>, Fluent.Base.Template<TOrderedMap> {}
}
interface OrderedMapES6<TKey, TValue> extends OrderedMapES6.Template<TKey, TValue, OrderedMapES6<TKey, TValue>> {}
class OrderedMapES6<TKey, TValue> {
  constructor() {
    new C.Fn(OrderedMap<TKey, TValue>()).apply(this, []);
  }
  static clone: () => typeof OrderedMapES6 = (
    () => class<TKey, TValue> extends OrderedMapES6<TKey, TValue> {}
  );
  static mutate: (callback: (NAryTree: typeof OrderedMapES6) => void) => typeof OrderedMapES6 = (
    callback => (
      U.apply(OrderedMapES6.clone())
      (_ => {
        callback(_);
        return _;
      })
    )
  );
}
P.Object.deepMerge(OrderedMapES6.prototype, OrderedMap().prototype);

export * from 'lib/Container/OrderedMap/OrderedMap'
export * as OrderedMapAdaptor from 'lib/Container/OrderedMap/Adaptor'
export {OrderedMapES6}