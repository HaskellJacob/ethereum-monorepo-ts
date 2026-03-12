import * as T from 'lib/type';
import * as $ from 'lib/$';
import { CallMethod } from 'lib/data-structure/common';
interface ArrayInternalKeys {
    readonly Array: unique symbol;
    readonly array: unique symbol;
}
declare const ArrayInternalKeys: ArrayInternalKeys;
declare let _: ArrayInternalKeys;
type _ = typeof _;
declare namespace Array {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Array extends Array.Kind, T0> = KindToHKT<T0>[Array];
    interface Template<Array extends Array.Kind, T0> extends Array.Template.Super<Array, T0>, Array.Template.Mixin<Array, T0> {
    }
    namespace Template {
        interface Mixin<Array extends Array.Kind, T0> {
            [_.Array]: true;
            [_.array]: T0[];
            Array: (CallMethod<(<TKey extends keyof Mixin<Array, T0>>(key: TKey) => Mixin<Array, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Array, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<Array, T0>;
            });
            constructor: $.Class<HKT<Array, T0>, T.Any[]>;
            length: T.Int;
            [index: T.Int]: T0;
            readonly array: T0[];
            middleware: (thisArg: HKT<Array, T0>) => HKT<Array, T0>;
            newArray: <T1>(array?: T1[]) => HKT<Array, T1>;
            /** overridden */
            new: <T1>(array?: T1[]) => HKT<Array, T1>;
            reduceL: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: T.Int, thisArg: HKT<Array, T0>) => TAcc) => TAcc;
            reduceR: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: T.Int, thisArg: HKT<Array, T0>) => TAcc) => TAcc;
            map: <T1>(fMap: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => T1) => HKT<Array, T1>;
            push: (...values: T0[]) => [count: T.Int][0];
            forEach: (callback: (value: T0, index: T.Int, thisArg: HKT<Array, T0>) => void) => void;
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
            concat: (rear: HKT<Array, T0>) => [thisArg: HKT<Array, T0>][0];
        }
        interface Super<Array extends Array.Kind, T0> {
            ctorArgs: () => [array: T0[]];
        }
    }
    namespace HKT {
        interface Static<Array extends Array.Kind, T0 = T.Any> {
            static: HKT.Static<Array, T0>;
            ES6: HKT.Static<Array, T0> & {
                new <T0>(array?: T0[]): HKT<Array, T0>;
                <T0>(array?: T0[]): void;
            };
            clone: () => ($.Class<HKT<Array, T0>, [array?: T0[]]> & HKT.Static<Array, T0>);
            is: (target: T.Any) => target is HKT<Array, T.Any>;
            hof: Array.HigherOrderFunctions;
        }
        interface Constructor<Array extends Array.Kind> extends HKT.Static<Array> {
            <T0>(): $.Class<HKT<Array, T0>, [array?: T0[]]> & HKT.Static<Array, T0>;
        }
    }
    interface HigherOrderFunctions {
        map: <T0>(f: (_: T0) => T0) => $.Class.Transformer<$.Class<HKT<Array.Kind, T0>>>;
    }
    interface Static extends HKT.Static<'Array'> {
    }
    interface Constructor extends HKT.Constructor<'Array'> {
    }
    interface Class extends Constructor {
        Super: (<Array extends Array.Kind, T0>() => $.Class<Array.Template.Super<Array, T0>, [array?: T0[]]>);
    }
}
declare let ArrayMixin: <Array extends keyof Array.KindToHKT<any>, T0>() => $.Mixin<Array.Template.Mixin<Array, T0>, Array.Template.Super<Array, T0>>;
declare let Array: Array.Class;
interface Array<T0 = T.Any> {
}
interface Array<T0> extends Array.Template<'Array', T0> {
}
export { Array, ArrayMixin };
export default Array;
declare module 'lib/data-structure/Array/impl' {
    namespace Array {
        interface KindToHKT<T0> {
            'Array T0': Array<T0>;
            'Array': Array<T0>;
            _: '';
        }
    }
}
