import { Kind1, Kind2, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import { Apply } from 'lib/Haskell/TypeClass/Control/Apply';
/** bind(>>=) & bindFst & bindSnd & sequence(>>) */
interface Bind<F extends Bind.Kind, Ts extends T.Tuple> extends T.Object.Required<Bind.Minimal<F, Ts>>, Apply<F, Ts> {
    ['(>>=)']: this['bind'];
    bindFst: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: (_: A) => HKT<F, [B, ...Ts]>) => HKT<F, [A, ...Ts]>;
    bindSnd: this['bind'];
    sequence: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: HKT<F, [B, ...Ts]>) => HKT<F, [B, ...Ts]>;
}
declare namespace Bind {
    type Kind = Apply.Kind;
    /** bind(>>=) */
    interface Minimal<F extends Bind.Kind, Ts extends T.Tuple> extends Apply.Minimal<F, Ts> {
        bind: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: (_: A) => HKT<F, [B, ...Ts]>) => HKT<F, [B, ...Ts]>;
    }
}
declare type Bind1<F extends Kind1, T0 = never> = Bind<F, [T0]>;
declare type Bind2<F extends Kind2, T0, T1 = never> = Bind<F, [T0, T1]>;
declare let Bind: <F extends keyof import("lib/Haskell/TypeClass/HKT").Kind1ToHKT1<any> | keyof import("lib/Haskell/TypeClass/HKT").Kind2ToHKT2<any, any> | keyof import("lib/Haskell/TypeClass/HKT").Kind3ToHKT3<any, any, any>, Ts extends any[]>(minimal: Bind.Minimal<F, Ts>) => Bind<F, Ts>;
declare let Bind1: <F extends Kind1, T0 = never>(minimal: Bind.Minimal<F, [T0]>) => Bind1<F, T0>;
declare let Bind2: <F extends Kind2, T0, T1 = never>(minimal: Bind.Minimal<F, [T0, T1]>) => Bind2<F, T0, T1>;
export { Bind, Bind1, Bind2 };
