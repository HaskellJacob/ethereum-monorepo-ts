import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Semiring} from 'lib/Haskell/TypeClass/Data/Semiring'

/** sub & negate */
interface Ring<F extends Ring.Kind, Ts extends T.Tuple = []>
extends
T.Object.Required<Ring.Minimal<F, Ts>>,
Semiring<F, Ts> {  
}
declare namespace Ring {
  type Kind = Semiring.Kind;
  /** sub | negate */
  interface Minimal<F extends Ring.Kind, Ts extends T.Tuple = []>
  extends
  Semiring.Minimal<F, Ts> {
    sub?: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => HKT<F, Ts>;
    negate?: (_: HKT<F, Ts>) => HKT<F, Ts>;
  }
}
type Ring0<F extends Kind0> = Ring<F>;
type Ring1<F extends Kind1, T0> = Ring<F, [T0]>;
type Ring2<F extends Kind2, T0, T1> = Ring<F, [T0, T1]>;

let Ring: <F extends Ring.Kind, Ts extends T.Tuple>(minimal: Ring.Minimal<F, Ts>) => Ring<F, Ts>;
Ring = minimal => U.define(Ring => ({
  ...Semiring(minimal),
  sub: a => b => (
    Ring().add(a)(Ring().negate(b))
  ),
  negate: a => (
    Ring().sub(Ring().zero())(a)
  ),
  ...minimal,
}));
let Ring0: <F extends Kind0>(minimal: Ring.Minimal<F>) => Ring0<F>;
Ring0 = Ring;
let Ring1: <F extends Kind1, T0>(minimal: Ring.Minimal<F, [T0]>) => Ring1<F, T0>;
Ring1 = Ring;
let Ring2: <F extends Kind2, T0, T1>(minimal: Ring.Minimal<F, [T0, T1]>) => Ring2<F, T0, T1>;
Ring2 = Ring;

export {Ring, Ring0, Ring1, Ring2}