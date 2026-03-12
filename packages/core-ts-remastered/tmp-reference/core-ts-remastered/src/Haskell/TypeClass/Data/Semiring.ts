import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'

/** add & mul & one & zero */
interface Semiring<F extends Semiring.Kind, Ts extends T.Tuple = []>
extends
T.Object.Required<Semiring.Minimal<F, Ts>> {
}
declare namespace Semiring {
  type Kind = Kind_<0>;
  /** add & mul & one & zero */
  interface Minimal<F extends Semiring.Kind, Ts extends T.Tuple = []> {
    add: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => HKT<F, Ts>;
    mul: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => HKT<F, Ts>;
    one: () => HKT<F, Ts>;
    zero: () => HKT<F, Ts>;
  }
}
type Semiring0<F extends Kind0> = Semiring<F>;
type Semiring1<F extends Kind1, T0> = Semiring<F, [T0]>;
type Semiring2<F extends Kind2, T0, T1> = Semiring<F, [T0, T1]>;

let Semiring: <F extends Semiring.Kind, Ts extends T.Tuple>(minimal: Semiring.Minimal<F, Ts>) => Semiring<F, Ts>;
Semiring = minimal => U.define(Semiring => ({
  ...minimal,
}));
let Semiring0: <F extends Kind0>(minimal: Semiring.Minimal<F>) => Semiring0<F>;
Semiring0 = Semiring;
let Semiring1: <F extends Kind1, T0>(minimal: Semiring.Minimal<F, [T0]>) => Semiring1<F, T0>;
Semiring1 = Semiring;
let Semiring2: <F extends Kind2, T0, T1>(minimal: Semiring.Minimal<F, [T0, T1]>) => Semiring2<F, T0, T1>;
Semiring2 = Semiring;

export {Semiring, Semiring0, Semiring1, Semiring2}