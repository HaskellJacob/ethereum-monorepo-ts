import { Kind0, Kind1, Kind2, Kind as Kind_, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
interface Semigroup<F extends Semigroup.Kind, Ts extends T.Tuple> extends T.Object.Required<Semigroup.Minimal<F, Ts>> {
    ['(<>)']: this['append'];
}
declare namespace Semigroup {
    type Kind = Kind_<0>;
    /** append(<>) */
    interface Minimal<F extends Semigroup.Kind, Ts extends T.Tuple> {
        append: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => HKT<F, Ts>;
    }
}
declare type Semigroup0<F extends Kind0> = Semigroup<F, []>;
declare type Semigroup1<F extends Kind1, T0> = Semigroup<F, [T0]>;
declare type Semigroup2<F extends Kind2, T0, T1> = Semigroup<F, [T0, T1]>;
declare let Semigroup: <F extends keyof import("lib/Haskell/TypeClass/HKT").Kind0ToHKT0 | keyof import("lib/Haskell/TypeClass/HKT").Kind1ToHKT1<any> | keyof import("lib/Haskell/TypeClass/HKT").Kind2ToHKT2<any, any> | keyof import("lib/Haskell/TypeClass/HKT").Kind3ToHKT3<any, any, any>, Ts extends any[]>(minimal: Semigroup.Minimal<F, Ts>) => Semigroup<F, Ts>;
declare let Semigroup0: <F extends Kind0>(minimal: Semigroup.Minimal<F, []>) => Semigroup0<F>;
declare let Semigroup1: <F extends Kind1, T0>(minimal: Semigroup.Minimal<F, [T0]>) => Semigroup1<F, T0>;
declare let Semigroup2: <F extends Kind2, T0, T1>(minimal: Semigroup.Minimal<F, [T0, T1]>) => Semigroup2<F, T0, T1>;
export { Semigroup, Semigroup0, Semigroup1, Semigroup2 };
