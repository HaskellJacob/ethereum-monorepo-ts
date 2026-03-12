import { Kind1, Kind2, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import { Apply } from 'lib/Haskell/TypeClass/Control/Apply';
interface Applicative<F extends Applicative.Kind, Ts extends T.Tuple> extends T.Object.Required<Applicative.Minimal<F, Ts>>, Apply<F, Ts> {
}
declare namespace Applicative {
    type Kind = Apply.Kind;
    /** pure */
    interface Minimal<F extends Applicative.Kind, Ts extends T.Tuple> extends Apply.Minimal<F, Ts> {
        pure: <A>(_: A) => HKT<F, [A, ...Ts]>;
    }
}
declare type Applicative1<F extends Kind1, T0 = never> = Applicative<F, [T0]>;
declare type Applicative2<F extends Kind2, T0, T1 = never> = Applicative<F, [T0, T1]>;
declare let Applicative: <F extends keyof import("lib/Haskell/TypeClass/HKT").Kind1ToHKT1<any> | keyof import("lib/Haskell/TypeClass/HKT").Kind2ToHKT2<any, any> | keyof import("lib/Haskell/TypeClass/HKT").Kind3ToHKT3<any, any, any>, Ts extends any[]>(minimal: Applicative.Minimal<F, Ts>) => Applicative<F, Ts>;
declare let Applicative1: <F extends Kind1, T0 = never>(minimal: Applicative.Minimal<F, [T0]>) => Applicative1<F, T0>;
declare let Applicative2: <F extends Kind2, T0, T1 = never>(minimal: Applicative.Minimal<F, [T0, T1]>) => Applicative2<F, T0, T1>;
export { Applicative, Applicative1, Applicative2 };
