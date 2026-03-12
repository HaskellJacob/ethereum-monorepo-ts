import { Kind0, Kind1, Kind2, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import { Semiring } from 'lib/Haskell/TypeClass/Data/Semiring';
/** sub & negate */
interface Ring<F extends Ring.Kind, Ts extends T.Tuple = []> extends T.Object.Required<Ring.Minimal<F, Ts>>, Semiring<F, Ts> {
}
declare namespace Ring {
    type Kind = Semiring.Kind;
    /** sub | negate */
    interface Minimal<F extends Ring.Kind, Ts extends T.Tuple = []> extends Semiring.Minimal<F, Ts> {
        sub?: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => HKT<F, Ts>;
        negate?: (_: HKT<F, Ts>) => HKT<F, Ts>;
    }
}
declare type Ring0<F extends Kind0> = Ring<F>;
declare type Ring1<F extends Kind1, T0> = Ring<F, [T0]>;
declare type Ring2<F extends Kind2, T0, T1> = Ring<F, [T0, T1]>;
declare let Ring: <F extends Ring.Kind, Ts extends T.Tuple>(minimal: Ring.Minimal<F, Ts>) => Ring<F, Ts>;
declare let Ring0: <F extends Kind0>(minimal: Ring.Minimal<F>) => Ring0<F>;
declare let Ring1: <F extends Kind1, T0>(minimal: Ring.Minimal<F, [T0]>) => Ring1<F, T0>;
declare let Ring2: <F extends Kind2, T0, T1>(minimal: Ring.Minimal<F, [T0, T1]>) => Ring2<F, T0, T1>;
export { Ring, Ring0, Ring1, Ring2 };
