import * as T from 'lib/Type';
import * as C from 'lib/Common';
import { Fluent } from 'lib/DataStructure/Fluent';
interface VectorSymbols {
    readonly Vector: unique symbol;
    readonly TValue: unique symbol;
    readonly array: unique symbol;
}
declare const VectorSymbols: VectorSymbols;
declare let _: VectorSymbols;
declare namespace Vector {
    interface Class<TValue> {
        [_.Vector]: true;
        [_.TValue]: TValue;
    }
    interface Template<TValue, TVector extends Vector.Class<TValue>> extends Vector.Class<TValue> {
        [_.array]: TValue[];
        Vector: <TName extends keyof (typeof _)>(this: TVector, name: TName) => Vector<TValue>[(typeof _)[TName]];
        set length(_: T.Int);
        get length(): T.Int;
        forEach: (this: TVector, callback: (value: TValue, index: T.Int, vector: TVector) => void) => void;
        push: (this: TVector, value: TValue) => [numValues: 1 | 0][0];
        push_: (this: TVector, ...values: TValue[]) => [numValues: T.Int][0];
        unshift: (this: TVector, value: TValue) => [numValues: 1 | 0][0];
        pop: (this: TVector) => [valueRemoved: TValue | undefined][0];
        shift: (this: TVector) => [valueRemoved: TValue | undefined][0];
        map: <TNewValue>(this: TVector, fn: (value: TValue, index: T.Int, vector: TVector) => TNewValue) => Vector.Class<TNewValue>;
        reduceL: <TAcc>(this: TVector, reducer: (acc: TAcc, value: TValue, index: T.Int, vector: TVector) => TAcc, seed: TAcc) => [acc: TAcc][0];
        reduceR: <TAcc>(this: TVector, reducer: (acc: TAcc, value: TValue, index: T.Int, vector: TVector) => TAcc, seed: TAcc) => [acc: TAcc][0];
        findIndex: (this: TVector, predicate: (value: TValue, index: T.Int, vector: TVector) => T.Bool) => [index: T.Int][0];
        find: (this: TVector, predicate: (value: TValue, index: T.Int, vector: TVector) => T.Bool) => TValue | undefined;
        slice: (this: TVector, indexBegin?: T.Int, indexEnd?: T.Int) => [newVector: TVector][0];
        shiftN: (this: TVector, offset: T.Int) => [valuesRemoved: TVector][0];
        splice: (this: TVector, indexBegin: T.Int, removeCount: T.Int, ...values: TValue[]) => [valuesRemoved: Vector<TValue>][0];
        join: (this: TVector, separator?: T.String) => T.String;
        equal: (this: TVector, another: TVector, valueWiseEqual?: (value0: TValue, value1: TValue) => T.Bool) => T.Bool;
        reverse: (this: TVector) => TVector;
        toString: (this: TVector) => T.String;
    }
    interface Constructor {
        <TValue = T.Any>(): C.Class<Vector<TValue>> & C.Class<{}, [array?: TValue[]]>;
    }
    interface Static {
        Base: <TValue>() => C.Class<Vector.Base<TValue> & Fluent.Base, [array?: TValue[]]>;
        proxify: <TVectorClass extends C.Class<Vector>>(VectorClass: TVectorClass) => TVectorClass;
    }
    namespace Base {
        interface Template<TValue, TVector extends Vector.Class<TValue> = Vector<TValue>> extends T.Object.Pick<Vector.Template<TValue, TVector>, typeof _['array']> {
            newVector: <TNewValue = TValue>(array?: TNewValue[]) => Vector<TNewValue>;
        }
    }
    interface Base<TValue> extends Base.Template<TValue> {
    }
}
interface Vector<TValue = T.Any> extends Vector.Template<TValue, Vector<TValue>>, Vector.Base.Template<TValue, Vector<TValue>>, Fluent.Template<Vector<TValue>>, Fluent.Base.Template<Vector<TValue>> {
    map: <TNewValue>(this: Vector<TValue>, fn: (value: TValue, index: T.Int, vector: Vector<TValue>) => TNewValue) => Vector<TNewValue>;
}
declare let VectorMixin: <TValue>() => C.Mixin<C.Class<Vector<TValue>, any[]>, C.Class<Vector.Base<TValue>, any[]>>;
declare let Vector: Vector.Constructor & Vector.Static;
export { Vector, VectorMixin, VectorSymbols };
