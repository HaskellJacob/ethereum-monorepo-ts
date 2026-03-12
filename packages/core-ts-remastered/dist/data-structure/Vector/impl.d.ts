import * as T from 'lib/type';
import * as $ from 'lib/$';
import { CallMethod } from 'lib/data-structure/common';
interface VectorInternalKeys {
    readonly Vector: unique symbol;
    readonly array: unique symbol;
}
declare const VectorInternalKeys: VectorInternalKeys;
declare let _: VectorInternalKeys;
type _ = typeof _;
declare namespace Vector {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Vector extends Vector.Kind, T0> = KindToHKT<T0>[Vector];
    interface Template<Vector extends Vector.Kind, T0> extends Vector.Template.Super<Vector, T0>, Vector.Template.Mixin<Vector, T0> {
    }
    namespace Template {
        interface Mixin<Vector extends Vector.Kind, T0> {
            [_.Vector]: true;
            [_.array]: T0[];
            Vector: (CallMethod<(<TKey extends keyof Mixin<Vector, T0>>(key: TKey) => Mixin<Vector, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Vector, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<Vector, T0>;
            });
            constructor: $.Class<HKT<Vector, T0>, T.Any[]>;
            length: T.Int;
            [index: T.Int]: T0;
            readonly array: T0[];
            middleware: (thisArg: HKT<Vector, T0>) => HKT<Vector, T0>;
            newVector: <T1>(array?: T1[]) => HKT<Vector, T1>;
            /** overridden */
            new: <T1>(array?: T1[]) => HKT<Vector, T1>;
            reduceL: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => TAcc) => TAcc;
            reduceR: <TAcc>(acc: TAcc, fReduce: (acc: TAcc, value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => TAcc) => TAcc;
            map: <T1>(fMap: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => T1) => HKT<Vector, T1>;
            push: (...values: T0[]) => [count: T.Int][0];
            forEach: (callback: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => void) => void;
            some: (predicate: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => T.Bool) => T.Bool;
            every: (predicate: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => T.Bool) => T.Bool;
            findIndex: (predicate: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => T.Bool) => [index: T.Int][0];
            find: (predicate: (value: T0, index: T.Int, thisArg: HKT<Vector, T0>) => T.Bool) => T0 | undefined;
            slice: (indexBegin?: T.Int, indexEnd?: T.Int) => [newVector: HKT<Vector, T0>][0];
            shiftN: (offset: T.Int) => [valuesRemoved: HKT<Vector, T0>][0];
            splice: (indexBegin: T.Int, removeCount: T.Int, ...values: T0[]) => [valuesRemoved: HKT<Vector, T0>][0];
            join: (separator?: T.String) => T.String;
            equal: (another: HKT<Vector, T0>, valueWiseEqual?: (value0: T0, value1: T0) => T.Bool) => T.Bool;
            reverse: () => HKT<Vector, T0>;
            toString: () => T.String;
            deleteAt: (index: T.Int) => void;
            concat: (rear: HKT<Vector, T0>) => [thisArg: HKT<Vector, T0>][0];
        }
        interface Super<Vector extends Vector.Kind, T0> {
            ctorArgs: () => [array: T0[]];
        }
    }
    namespace HKT {
        interface Static<Vector extends Vector.Kind, T0 = T.Any> {
            static: Static<Vector, T0>;
            ES6: Static<Vector, T0> & {
                new <T0>(array?: T0[]): HKT<Vector, T0>;
                (): void;
            } & $.Class<HKT<Vector.Kind, T.Any>>;
            clone: () => Static<Vector, T0>['ES6'];
            is: (target: T.Any) => target is HKT<Vector, T.Any>;
            hof: Vector.HigherOrderFunctions;
        }
        interface Constructor<Vector extends Vector.Kind> extends HKT.Static<Vector> {
            <T0>(): $.Class<HKT<Vector, T0>, [array?: T0[]]> & HKT.Static<Vector, T0>;
        }
    }
    interface HigherOrderFunctions {
        map: <T0>(f: (_: T0) => T0) => $.Class.Transformer<$.Class<HKT<Vector.Kind, T0>>>;
    }
    interface Static extends HKT.Static<'Vector'> {
    }
    interface Constructor extends HKT.Constructor<'Vector'> {
    }
    interface Class extends Constructor {
        Super: (<Vector extends Vector.Kind, T0>() => $.Class<Vector.Template.Super<Vector, T0>, [array?: T0[]]>);
    }
}
declare let VectorMixin: <Vector extends keyof Vector.KindToHKT<any>, T0>() => $.Mixin<Vector.Template.Mixin<Vector, T0>, Vector.Template.Super<Vector, T0>>;
declare let Vector: Vector.Class;
interface Vector<T0 = T.Any> {
}
interface Vector<T0> extends Vector.Template<'Vector', T0> {
}
export { Vector, VectorMixin };
export default Vector;
declare module 'lib/data-structure/Vector/impl' {
    namespace Vector {
        interface KindToHKT<T0> {
            'Vector T0': Vector<T0>;
            'Vector': Vector<T0>;
        }
    }
}
