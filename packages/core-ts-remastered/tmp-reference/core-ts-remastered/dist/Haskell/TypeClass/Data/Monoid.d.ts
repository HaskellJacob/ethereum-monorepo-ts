import { Kind0, Kind1, Kind2, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import { Semigroup } from 'lib/Haskell/TypeClass/Data/Semigroup';
interface Monoid<F extends Monoid.Kind, Ts extends T.Tuple> extends T.Object.Required<Monoid.Minimal<F, Ts>>, Semigroup<F, Ts> {
}
declare namespace Monoid {
    type Kind = Semigroup.Kind;
    /** mempty */
    interface Minimal<F extends Monoid.Kind, Ts extends T.Tuple> extends Semigroup.Minimal<F, Ts> {
        mempty: () => HKT<F, Ts>;
    }
}
declare type Monoid0<F extends Kind0> = Monoid<F, []>;
declare type Monoid1<F extends Kind1, T0> = Monoid<F, [T0]>;
declare type Monoid2<F extends Kind2, T0, T1> = Monoid<F, [T0, T1]>;
declare let Monoid: <F extends keyof import("lib/Haskell/TypeClass/HKT").Kind0ToHKT0 | keyof import("lib/Haskell/TypeClass/HKT").Kind1ToHKT1<any> | keyof import("lib/Haskell/TypeClass/HKT").Kind2ToHKT2<any, any> | keyof import("lib/Haskell/TypeClass/HKT").Kind3ToHKT3<any, any, any>, Ts extends any[]>(minimal: Monoid.Minimal<F, Ts>) => Monoid<F, Ts>;
declare let Monoid0: <F extends Kind0>(minimal: Monoid.Minimal<F, []>) => Monoid0<F>;
declare let Monoid1: <F extends Kind1, T0>(minimal: Monoid.Minimal<F, [T0]>) => Monoid1<F, T0>;
declare let Monoid2: <F extends Kind2, T0, T1>(minimal: Monoid.Minimal<F, [T0, T1]>) => Monoid2<F, T0, T1>;
export { Monoid, Monoid0, Monoid1, Monoid2 };
