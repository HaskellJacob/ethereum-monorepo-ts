import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as D from 'lib/DataStructure'
//import {AVLTreeAdaptor} from 'lib/Container/OrderedMap/Adaptor'
import {AVLTreeAdaptor} from './Adaptor/AVLTreeAdaptor'

interface OrderedMapSymbols {
  readonly OrderedMap: unique symbol;
  readonly OrderedMapAdaptor: unique symbol;
}
const OrderedMapSymbols = {
  OrderedMap: Symbol('OrderedMap<TKey,TValue>'),
  OrderedMapAdaptor: Symbol('OrderedMapAdaptor<TKey,TValue>'),
} as OrderedMapSymbols;
const _ = OrderedMapSymbols;

declare namespace OrderedMap {
  interface Class extends OrderedMap.Adaptor.Class {
    [_.OrderedMap]: true;
  }
  interface Template<TKey, TValue, TOrderedMap extends OrderedMap.Class = OrderedMap.Class>
  extends
  OrderedMap.Class, OrderedMap.Adaptor.Template<TKey, TValue, TOrderedMap> {
    adaptor: Adaptor.Template<TKey, TValue>;
  }
  namespace Adaptor {
    interface Class {
      [_.OrderedMapAdaptor]: true;
    }
    interface Template<TKey, TValue, TAdaptor extends OrderedMap.Adaptor.Class = OrderedMap.Adaptor.Class> 
    extends 
    OrderedMap.Adaptor.Class {
      less: C.StrictWeakOrdering<TKey>;
      get: (this: TAdaptor, key: TKey) => TValue;
      put: (this: TAdaptor, key: TKey, value: TValue) => void;
      delete: (this: TAdaptor, key: TKey) => [deletedValue: TValue | null][0];
      size: (this: TAdaptor) => T.Int;
      forEach: (this: TAdaptor, callback: (key: TKey, value: TValue) => void) => void;
    }
  }
  type Constructor = <TKey, TValue>() => C.Class<OrderedMap<TKey, TValue>> & C.Class<{}, []>;
  interface Static {}
}
interface OrderedMap<TKey, TValue> 
extends 
OrderedMap.Template<TKey, TValue, OrderedMap<TKey, TValue>>,
D.Fluent.Template<OrderedMap<TKey, TValue>> {  
}
let OrderedMap = (function (): OrderedMap.Constructor & OrderedMap.Static {
  let OrderedMap: OrderedMap.Constructor;
  OrderedMap = <TKey, TValue>() => (function () {
    let OrderedMap = new C.Class<OrderedMap<TKey, TValue> & D.Fluent.Base, []>(
      function (this) {
        this[_.OrderedMap] = this[_.OrderedMapAdaptor] = true;
        this.adaptor = new (AVLTreeAdaptor<TKey, TValue>());
      }
    );
    OrderedMap.prototype.less = function (this: OrderedMap<TKey, TValue>, a, b) {
      return this.adaptor.less(a, b);
    };
    OrderedMap.prototype.get = function (this, key) {
      return this.adaptor.get(key);
    };
    OrderedMap.prototype.put = function (this, key, value) {
      return this.adaptor.put(key, value);
    };
    OrderedMap.prototype.delete = function (this, key) {
      return this.adaptor.delete(key);
    };
    OrderedMap.prototype.size = function (this) {
      return this.adaptor.size();
    };
    OrderedMap.prototype.forEach = function (this, callback) {
      return this.adaptor.forEach(callback);
    };
    OrderedMap.prototype.newFluent = () => new D.Fluent;
    OrderedMap = C.mix(OrderedMap).with(D.FluentMixin).Class();
    return OrderedMap;
  })();
  return P.Object.assign(OrderedMap, {});
})();

export {OrderedMap, OrderedMapSymbols}