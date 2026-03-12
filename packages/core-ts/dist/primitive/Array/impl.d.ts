import * as T from 'lib/type';
import { $Class } from 'lib/class';
import { $Mixin } from 'lib/mixin';
import { $Fluent_1 } from 'lib/primitive/Fluent/impl';
interface $ArraySymbols {
    readonly Array: unique symbol;
    readonly T0: unique symbol;
    readonly array: unique symbol;
}
declare const $ArraySymbols: $ArraySymbols;
declare let _: $ArraySymbols;
declare module 'lib/primitive/Array/impl' {
    namespace $Array {
        interface KindToHKT<T0> {
            'Array': $Array<T0>;
            'Array T0': $Array<T0>;
        }
    }
}
declare module 'lib/primitive/Fluent/impl' {
    namespace $Fluent_1 {
        interface KindToHKT<T0> {
            'Array': $Array<T0>;
            'Array T0': $Array<T0>;
        }
    }
}
declare namespace $Array {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Array extends $Array.Kind, T0> = KindToHKT<T0>[Array];
    interface Template<Array extends $Array.Kind, T0> {
        [_.Array]: true;
        [_.T0]: T0;
        [_.array]: T0[];
        $Array: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => HKT<Array, T0>[(typeof _)[TPrivateKey]];
        reduceL: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: number, thisArg: HKT<Array, T0>) => TAcc) => TAcc;
        reduceR: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: number, thisArg: HKT<Array, T0>) => TAcc) => TAcc;
        map: <T1>(fMap: (value: T0, index: number, thisArg: HKT<Array, T0>) => T1) => HKT<Array, T1>;
        push: (...values: T0[]) => [count: T.Int][0];
        forEach: (callback: (value: T0, index: number, thisArg: HKT<Array, T0>) => void) => void;
        some: (predicate: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => T.Bool) => T.Bool;
        every: (predicate: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => T.Bool) => T.Bool;
        findIndex: (predicate: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => T.Bool) => [index: T.Int][0];
        find: (predicate: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => T.Bool) => T0 | undefined;
        slice: (indexBegin?: T.Int, indexEnd?: T.Int) => [newArray: HKT<Array, T0>][0];
        shiftN: (offset: T.Int) => [valuesRemoved: HKT<Array, T0>][0];
        splice: (indexBegin: T.Int, removeCount: T.Int, ...values: T0[]) => [valuesRemoved: HKT<Array, T0>][0];
        join: (separator?: T.String) => T.String;
        equal: (another: HKT<Array, T0>, valueWiseEqual?: (value0: T0, value1: T0) => T.Bool) => T.Bool;
        reverse: () => HKT<Array, T0>;
        toString: () => T.String;
        deleteAt: (index: T.Int) => void;
    }
    namespace Super {
        interface Template<Array extends $Array.Kind, T0> {
            array: () => T0[];
            new$Array: <T1>(array?: T1[]) => HKT<Array, T1>;
        }
    }
    namespace Sub {
        interface Template<Array extends $Array.Kind, T0> extends $Array.Super.Template<Array, T0>, $Array.Template<Array, T0> {
        }
    }
}
declare let $Array: (<T0>() => $Class<$Array<T0>, [array?: T0[]]>) & {
    Super: <Array extends keyof $Array.KindToHKT<any>, T0_1>() => $Class<$Array.Super.Template<Array, T0_1>, [array?: T0_1[] | undefined]>;
};
interface $Array<T0> extends $Fluent_1.Sub.Template<'Array', T0>, $Array.Sub.Template<'Array', T0> {
}
declare let $ArrayMixin: <Array extends keyof $Array.KindToHKT<any>, T0>() => $Mixin<$Array.Template<Array, T0>, $Array.Super.Template<Array, T0>>;
export { $Array, $ArrayMixin, $ArraySymbols };
declare module 'lib/primitive/Array/impl' {
    namespace $Array {
        interface KindToHKT<T0> {
            'SubArray': SubArray<T0>;
        }
    }
}
declare module 'lib/primitive/Fluent/impl' {
    namespace $Fluent_1 {
        interface KindToHKT<T0> {
            'SubArray': SubArray<T0>;
        }
    }
}
declare namespace SubArray {
    interface Template<Array extends $Array.Kind, T0> {
        a: 1;
    }
    namespace Super {
        interface Template<Array extends $Array.Kind, T0> extends $Array.Sub.Template<Array, T0> {
        }
    }
    namespace Sub {
        interface Template<Array extends $Array.Kind, T0> extends SubArray.Super.Template<Array, T0>, SubArray.Template<Array, T0> {
        }
    }
}
interface SubArray<T0> extends $Fluent_1.Sub.Template<'SubArray', T0>, SubArray.Sub.Template<'SubArray', T0> {
}
