import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as TypeClass from 'lib/Haskell/Type/Data/Tuple/TypeClass';
interface TupleSymbols {
    readonly Tuple: unique symbol;
    readonly value0: unique symbol;
    readonly value1: unique symbol;
}
declare const TupleSymbols: TupleSymbols;
declare let _: TupleSymbols;
declare namespace Tuple {
    interface Class {
        [_.Tuple]: true;
    }
    interface KindToHKT<T0, T1> {
    }
    type Kind = keyof KindToHKT<T.Any, T.Any>;
    type HKT<Tuple extends Tuple.Kind, T0, T1> = KindToHKT<T0, T1>[Tuple];
    interface Template<Tuple extends Tuple.Kind, T0, T1> extends Tuple.Class {
        Tuple: <TName extends keyof (typeof _)>(this: HKT<Tuple, T0, T1>, name: TName) => Template<Tuple, T0, T1>[(typeof _)[TName]];
        [_.value0]: T0;
        [_.value1]: T1;
        fst: (this: HKT<Tuple, T0, T1>) => T0;
        snd: (this: HKT<Tuple, T0, T1>) => T1;
        swap: (this: HKT<Tuple, T0, T1>) => HKT<Tuple, T1, T0>;
        bimap: <T2, T3>(this: HKT<Tuple, T0, T1>, lmap: (fst: T0) => T2, rmap: (snd: T1) => T3) => [new: HKT<Tuple, T2, T3>][0];
    }
    namespace Base {
        interface Template<Tuple extends Tuple.Kind, T0, T1> extends T.Object.Pick<Tuple.Template<Tuple, T0, T1>, typeof _['Tuple'] | typeof _['value0'] | typeof _['value1']> {
            newTuple: <T0, T1>(fst: T0, snd: T1) => HKT<Tuple, T0, T1>;
        }
    }
    interface Base<T0, T1> extends Base.Template<Tuple.Kind, T0, T1> {
    }
    type Constructor = <T0, T1>() => C.Class<Tuple<T0, T1>> & C.Class<{}, [fst: T0, snd: T1]>;
    interface Static {
        fst: <T0, T1>(_: Tuple<T0, T1>) => T0;
        snd: <T0, T1>(_: Tuple<T0, T1>) => T1;
        curry: <T0, T1, T2>(_: (_: Tuple<T0, T1>) => T2) => (_: T0) => (_: T1) => T2;
        uncurry: <T0, T1, T2>(_: (_: T0) => (_: T1) => T2) => (_: Tuple<T0, T1>) => T2;
        swap: <T0, T1>(_: Tuple<T0, T1>) => Tuple<T1, T0>;
        TypeClass: typeof TypeClass;
    }
}
interface Tuple<T0, T1> extends Tuple.Template<'Data.Tuple', T0, T1>, Tuple.Base.Template<'Data.Tuple', T0, T1> {
}
declare let TupleMixin: <T0, T1>() => C.Mixin<C.Class<Tuple<T0, T1>, any[]>, C.Class<Tuple.Base<T0, T1>, any[]>>;
declare let Tuple: Tuple.Constructor & Tuple.Static;
export { Tuple, TupleMixin, TupleSymbols };
declare module 'lib/Haskell/Type/Data/Tuple/Tuple' {
    namespace Tuple {
        interface KindToHKT<T0, T1> {
            ['Data.Tuple']: Tuple<T0, T1>;
        }
    }
}
