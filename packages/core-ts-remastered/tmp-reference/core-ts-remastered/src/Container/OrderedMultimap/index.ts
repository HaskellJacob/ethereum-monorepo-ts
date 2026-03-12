import {OrderedMultimap} from 'lib/Container/OrderedMultimap/OrderedMultimap'
import {Fluent} from 'lib/DataStructure/Fluent'
import * as T from 'lib/Type'
import * as C from 'lib/Common'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'

declare namespace OrderedMultimapES6 {
  interface Template<TKey, TValue, TOrderedMultimap extends OrderedMultimap.Class & Fluent.Class> 
  extends 
  OrderedMultimap.Template<TKey, TValue, TOrderedMultimap>, 
  Fluent.Template<TOrderedMultimap>, Fluent.Base.Template<TOrderedMultimap> {}
}
interface OrderedMultimapES6<TKey, TValue> extends OrderedMultimapES6.Template<TKey, TValue, OrderedMultimapES6<TKey, TValue>> {}
class OrderedMultimapES6<TKey, TValue> {
  constructor() {
    new C.Fn(OrderedMultimap<TKey, TValue>()).apply(this, []);
  }
  static clone: () => typeof OrderedMultimapES6 = (
    () => class<TKey, TValue> extends OrderedMultimapES6<TKey, TValue> {}
  );
  static mutate: (callback: (NAryTree: typeof OrderedMultimapES6) => void) => typeof OrderedMultimapES6 = (
    callback => (
      U.apply(OrderedMultimapES6.clone())
      (_ => {
        callback(_);
        return _;
      })
    )
  );
}
P.Object.deepMerge(OrderedMultimapES6.prototype, OrderedMultimap().prototype);

export * from 'lib/Container/OrderedMultimap/OrderedMultimap'
export * as OrderedMultimapAdaptor from 'lib/Container/OrderedMultimap/Adaptor'
export {OrderedMultimapES6}