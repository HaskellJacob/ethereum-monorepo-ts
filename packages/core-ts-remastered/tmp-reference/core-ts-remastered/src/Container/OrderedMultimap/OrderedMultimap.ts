import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as D from 'lib/DataStructure'
import {AVLTreeAdaptor} from './Adaptor/AVLTreeAdaptor'

interface OrderedMultimapSymbols {
  readonly OrderedMultimap: unique symbol;
  readonly OrderedMultimapAdaptor: unique symbol;
}
const OrderedMultimapSymbols = {
  OrderedMultimap: Symbol('OrderedMap<TKey,TValue>'),
  OrderedMultimapAdaptor: Symbol('OrderedMapAdaptor<TKey,TValue>'),
} as OrderedMultimapSymbols;
const _ = OrderedMultimapSymbols;

declare namespace OrderedMultimap {
  interface Class extends OrderedMultimap.Adaptor.Class {
    [_.OrderedMultimap]: true;
  }
  interface Template<TKey, TValue, TOrderedMap extends OrderedMultimap.Class = OrderedMultimap.Class>
  extends
  OrderedMultimap.Class, OrderedMultimap.Adaptor.Template<TKey, TValue, TOrderedMap> {
    adaptor: Adaptor.Template<TKey, TValue>;
  }
  namespace Adaptor {
    interface Class {
      [_.OrderedMultimapAdaptor]: true;
    }
    interface Template<TKey, TValue, TAdaptor extends OrderedMultimap.Adaptor.Class = OrderedMultimap.Adaptor.Class> 
    extends 
    OrderedMultimap.Adaptor.Class {
      less: C.StrictWeakOrdering<TKey>;
      get: (this: TAdaptor, key: TKey) => TValue[];
      put: (this: TAdaptor, key: TKey, value: TValue) => void;
      delete: (this: TAdaptor, key: TKey) => [deletedValues: TValue[]][0];
      size: (this: TAdaptor) => T.Int;
      forEach: (this: TAdaptor, callback: (key: TKey, value: TValue) => void) => void;
    }
  }
  type Constructor = <TKey, TValue>() => C.Class<OrderedMultimap<TKey, TValue>> & C.Class<{}, []>;
  interface Static {}
}
interface OrderedMultimap<TKey, TValue> 
extends 
OrderedMultimap.Template<TKey, TValue, OrderedMultimap<TKey, TValue>>,
D.Fluent.Template<OrderedMultimap<TKey, TValue>> {  
}
let OrderedMultimap = (function (): OrderedMultimap.Constructor & OrderedMultimap.Static {
  let OrderedMultimap: OrderedMultimap.Constructor;
  OrderedMultimap = <TKey, TValue>() => (function () {
    let OrderedMultimap = new C.Class<OrderedMultimap<TKey, TValue> & D.Fluent.Base, []>(
      function (this) {
        this[_.OrderedMultimap] = this[_.OrderedMultimapAdaptor] = true;
        this.adaptor = new (AVLTreeAdaptor<TKey, TValue>());
      }
    );
    OrderedMultimap.prototype.less = function (this: OrderedMultimap<TKey, TValue>, a, b) {
      return this.adaptor.less(a, b);
    };
    OrderedMultimap.prototype.get = function (this, key) {
      return this.adaptor.get(key);
    };
    OrderedMultimap.prototype.put = function (this, key, value) {
      return this.adaptor.put(key, value);
    };
    OrderedMultimap.prototype.delete = function (this, key) {
      return this.adaptor.delete(key);
    };
    OrderedMultimap.prototype.size = function (this) {
      return this.adaptor.size();
    };
    OrderedMultimap.prototype.forEach = function (this, callback) {
      return this.adaptor.forEach(callback);
    };
    OrderedMultimap.prototype.newFluent = () => new D.Fluent;
    OrderedMultimap = C.mix(OrderedMultimap).with(D.FluentMixin).Class();
    return OrderedMultimap;
  })();
  return P.Object.assign(OrderedMultimap, {});
})();

export {OrderedMultimap, OrderedMultimapSymbols}