import { Kind2, Kind as Kind_, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
/** compose(.) & rlcompose(<<<) & lrcompose(>>>) */
interface Semigroupoid<F extends Semigroupoid.Kind, Ts extends T.Tuple> extends T.Object.Required<Semigroupoid.Minimal<F, Ts>> {
    ['(.)']: this['compose'];
    rlcompose: <B, C>(_: HKT<F, [B, C, ...Ts]>) => <A>(_: HKT<F, [A, B, ...Ts]>) => HKT<F, [A, C, ...Ts]>;
    ['(<<<)']: this['rlcompose'];
    lrcompose: <A, B>(_: HKT<F, [A, B, ...Ts]>) => <C>(_: HKT<F, [B, C, ...Ts]>) => HKT<F, [A, C, ...Ts]>;
    ['(>>>)']: this['lrcompose'];
}
declare namespace Semigroupoid {
    type Kind = Kind_<2>;
    /** compose(.) */
    interface Minimal<F extends Semigroupoid.Kind, Ts extends T.Tuple> {
        compose: <B, C>(_: HKT<F, [B, C, ...Ts]>) => <A>(_: HKT<F, [A, B, ...Ts]>) => HKT<F, [A, C, ...Ts]>;
    }
}
declare type Semigroupoid2<F extends Kind2, T0 = never, T1 = never> = Semigroupoid<F, [T0, T1]>;
declare let Semigroupoid: <F extends keyof import("lib/Haskell/TypeClass/HKT").Kind2ToHKT2<any, any> | keyof import("lib/Haskell/TypeClass/HKT").Kind3ToHKT3<any, any, any>, Ts extends any[]>(minimal: Semigroupoid.Minimal<F, Ts>) => Semigroupoid<F, Ts>;
declare let Semigroupoid2: <F extends Kind2, T0 = never, T1 = never>(minimal: Semigroupoid.Minimal<F, [T0, T1]>) => Semigroupoid2<F, T0, T1>;
export { Semigroupoid, Semigroupoid2 };
