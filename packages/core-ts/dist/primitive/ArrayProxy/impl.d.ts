import { $Array } from 'lib/primitive/Array/impl';
import { $Class } from 'lib/class';
import { $Mixin } from 'lib/mixin';
import { $Fluent_1 } from 'lib/primitive/Fluent/impl';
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
        interface Template<Array extends $Array.Kind, T0> extends $Array.Sub.Template<Array, T0> {
        }
    }
    namespace Sub {
        interface Template<Array extends $Array.Kind, T0> extends $ArrayProxy.Super.Template<Array, T0>, $ArrayProxy.Template<Array, T0> {
        }
    }
}
declare let $ArrayProxy: <T0>() => $Class<$ArrayProxy<T0>, [array?: T0[]]>;
interface $ArrayProxy<T0> extends $Fluent_1.Sub.Template<'ArrayProxy', T0>, $ArrayProxy.Sub.Template<'ArrayProxy', T0> {
}
declare let $ArrayProxyMixin: <Array extends keyof $Array.KindToHKT<any>, T0>() => $Mixin<$ArrayProxy.Template<Array, T0>, $ArrayProxy.Super.Template<Array, T0>>;
export { $ArrayProxy, $ArrayProxyMixin };
