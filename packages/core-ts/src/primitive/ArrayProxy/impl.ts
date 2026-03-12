import {$Array, $ArrayMixin, $ArraySymbols} from 'lib/primitive/Array/impl'
import * as T from 'lib/type'
import {$Class} from 'lib/class'
import {$Mixin} from 'lib/mixin'
import {
  $placeholder,
  $applyL,
  $applyR,
} from 'lib/common'
import {$Fluent_1, $Fluent_1_Mixin} from 'lib/primitive/Fluent/impl'

declare module 'lib/primitive/Array/impl' {
  namespace $Array {
    interface KindToHKT<T0> {
      'ArrayProxy': $ArrayProxy<T0>;
      'ArrayProxy T0': $ArrayProxy<T0>;
    }
  }
}
declare module 'lib/primitive/Fluent/impl' {
  namespace $Fluent_1 {
    interface KindToHKT<T0> {
      'ArrayProxy': $ArrayProxy<T0>;
      'ArrayProxy T0': $ArrayProxy<T0>;
    }
  }
}
declare namespace $ArrayProxy {
  interface Template<Array extends $Array.Kind, T0> {
    length: number;
    [index: number]: T0;
  }

  namespace Super {
    interface Template<Array extends $Array.Kind, T0>
    extends
    $Array.Sub.Template<Array, T0> {}
  }
  
  namespace Sub {
    interface Template<Array extends $Array.Kind, T0>
    extends
    $ArrayProxy.Super.Template<Array, T0>,
    $ArrayProxy.Template<Array, T0> {
    }
  }
}
let $ArrayProxy = (
  <T0>(): $Class<$ArrayProxy<T0>, [array?: T0[]]> =>
  $applyL($Array.Super<'ArrayProxy', T0>())
  ($applyR(_ => $Fluent_1_Mixin<'ArrayProxy', T0>()(_)))
  ($applyR(_ => $ArrayMixin<'ArrayProxy', T0>()(_)))
  ($applyR(_ => $ArrayProxyMixin<'ArrayProxy', T0>()(_)))
  (_ => _)
);
interface $ArrayProxy<T0> 
extends 
$Fluent_1.Sub.Template<'ArrayProxy', T0>,
$ArrayProxy.Sub.Template<'ArrayProxy', T0> {
}
let $ArrayProxyMixin = (
  <Array extends $Array.Kind, T0>() =>
  new $Mixin<$ArrayProxy.Template<Array, T0>, $ArrayProxy.Super.Template<Array, T0>>(
    new $Class(function (this) {
      let instance: typeof this;
      Object.defineProperty(this, 'length', {
        get: function (this: $Array.HKT<Array, T0>) {
          return this.$Array('array').length;
        },
        set: function (this: $Array.HKT<Array, T0>, length: number) {
          if (length < 0) {
            length = 0;
          }
          return this.$Array('array').length = length;
        },
      });
      instance = new Proxy(this, {
        get: (target, prop) => {
          let index: number;
          if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
            return target.$Array('array')[index];
          }
          return target[prop];
        },
        set: (target, prop, value) => {
          let index: number;
          if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
            target.$Array('array')[index] = value;
            return true;
          }
          target[prop] = value;
          return true;
        }
      });
      return instance;
    }),
    $ArrayProxy => {
      return $ArrayProxy;
    }
  )
);

export {$ArrayProxy, $ArrayProxyMixin}