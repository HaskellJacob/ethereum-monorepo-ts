import {Class} from 'lib/Common/Class'
import {define, swap, apply, apply_, placeholder, trampoline_, Trampoline} from 'lib/Util/Common'
import * as T from 'lib/Common/Type'
import {Fluent} from 'lib/DataStructure/Common/Fluent'
import {Fn} from 'lib/Common/Fn'
import {StrictWeakOrdering} from 'lib/Common/StrictWeakOrdering'
import {AVLTreeAdaptor} from 'lib/Container/OrderedMap/Adaptor/AVLTreeAdaptor'

const SymbolOrderedMap = Symbol('OrderedMap<TKey,TValue>');
const SymbolTKey = Symbol('TKey');
const SymbolTValue = Symbol('TValue');
const SymbolOrderedMapAdaptor = Symbol('OrderedMapAdaptor<TKey,TValue>');

declare namespace OrderedMap {
  interface Class<TKey, TValue> {
    [SymbolOrderedMap]: undefined;
    [SymbolTKey]: TKey;
    [SymbolTValue]: TValue;
  }
  interface Template<TKey, TValue, TOrderedMap extends OrderedMap.Class<TKey, TValue>>
  extends
  OrderedMap.Class<TKey, TValue>, Fields.Template<TKey, TValue, TOrderedMap>, Methods.Template<TKey, TValue, TOrderedMap>
  {}

  namespace Fields {
    interface Template<TKey, TValue, TOrderedMap extends OrderedMap.Class<TKey, TValue>> {
      adaptor: OrderedMap.Adaptor<TKey, TValue>;
    }
  }
  
  namespace Methods {
    interface Template<TKey, TValue, TOrderedMap extends OrderedMap.Class<TKey, TValue>> {
      get: (this: TOrderedMap, key: TKey) => TValue;
      put: (this: TOrderedMap, key: TKey, value: TValue) => void;
      delete: (this: TOrderedMap, key: TKey) => [deletedValue: TValue | null][0];
      size: (this: TOrderedMap) => T.Int;
      forEach: (this: TOrderedMap, callback: (key: TKey, value: TValue) => void) => void;
    }
  }

  interface Constructor {
    <TKey, TValue>(less: StrictWeakOrdering<TKey>, Adaptor?: Adaptor.Constructor): Class.Constructor<OrderedMap<TKey, TValue>>;
  }

  namespace Adaptor {
    interface Class<TKey, TValue> {
      [SymbolOrderedMapAdaptor]: undefined;
      [SymbolTKey]: TKey;
      [SymbolTValue]: TValue;
    }
    interface Template<TKey, TValue, TAdaptor extends Adaptor.Class<TKey, TValue>> {
      get: (this: TAdaptor, key: TKey) => TValue;
      put: (this: TAdaptor, key: TKey, value: TValue) => void;
      delete: (this: TAdaptor, key: TKey) => [deletedValue: TValue | null][0];
      size: (this: TAdaptor) => T.Int;
      forEach: (this: TAdaptor, callback: (key: TKey, value: TValue) => void) => void;
    }

    interface Constructor {
      <TKey, TValue>(less: StrictWeakOrdering<TKey>): Class.Constructor<OrderedMap.Adaptor<TKey, TValue>, []>;
    }
  }
  interface Adaptor<TKey, TValue> extends Adaptor.Class<TKey, TValue>, Adaptor.Template<TKey, TValue, Adaptor<TKey, TValue>> {}
}
interface OrderedMap<TKey, TValue> extends OrderedMap.Template<TKey, TValue, OrderedMap<TKey, TValue>>, Fluent.Template<OrderedMap<TKey, TValue>> {}
let OrderedMap = (function (): OrderedMap.Constructor {
  let OrderedMap = <TKey, TValue>(less: StrictWeakOrdering<TKey>, Adaptor: OrderedMap.Adaptor.Constructor = AVLTreeAdaptor as unknown as OrderedMap.Adaptor.Constructor) => (
    (function () {
      let OrderedMap = Class.create(function (this: OrderedMap<TKey, TValue>) {
        this.adaptor = new (Adaptor<TKey, TValue>(less))();
      });
      OrderedMap.prototype.get = function (this, key) {
        return this.adaptor.get(key);
      }
      OrderedMap.prototype.put = function (this, key, value) {
        return this.adaptor.put(key, value);
      }
      OrderedMap.prototype.forEach = function (this, callback) {
        return this.adaptor.forEach(callback);
      }
      OrderedMap.prototype.delete = function (this, key) {
        return this.adaptor.delete(key);
      };
      OrderedMap.prototype.size = function (this) {
        return this.adaptor.size();
      };
      return OrderedMap;
    })()
  );
  return OrderedMap;
})();

export {OrderedMap}