import * as $ from 'lib/$1'
import * as T from 'lib/type'
import {OrderedMap, OrderedMap as OrderedMapAlias} from 'lib/container/OrderedMap/es5'

interface OrderedMapProxy<T0, T1> extends OrderedMap<T0, T1> {
  
}
declare namespace OrderedMapProxy {
  interface Constructor<T0, T1> extends OrderedMap.Constructor<T0, T1> {
    new <T0, T1>(pairs?: [key: T0, value: T1][]): OrderedMapProxy<T0, T1>;
    prototype: OrderedMapProxy<T0, T1> & {constructor: Constructor<T0, T1>};
    clone: () => Constructor<T0, T1>;
  }
}

let OrderedMapProxy = (function OrderedMapProxyThunk<T0, T1>(): OrderedMapProxy.Constructor<T.Any, T.Any> {
  let OrderedMap = OrderedMapAlias.clone();
  let OrderedMapProxy: OrderedMapProxy.Constructor<T0, T1>;
  OrderedMapProxy = $.Constructor<new (pairs?: [key: T0, value: T1][]) => OrderedMapProxy<T0, T1>>(
    function (this, pairs) {
      new $.Function(OrderedMap).apply(this, [pairs]);
      let instance = this;
      instance = new Proxy(instance, {});
      return 0 ||
      instance;
    }
  ) as typeof OrderedMapProxy;
  OrderedMapProxy.prototype = OrderedMap.prototype;
  OrderedMapProxy.prototype.constructor = OrderedMapProxy;
  OrderedMapProxy.static = OrderedMap.static;
  OrderedMapProxy.clone = OrderedMapProxyThunk;
  return OrderedMapProxy;
})();