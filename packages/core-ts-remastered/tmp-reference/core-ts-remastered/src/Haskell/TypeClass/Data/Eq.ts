import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import * as Type from 'lib/Haskell/Type'

/** equal & notEqual */
interface Eq<F extends Eq.Kind, Ts extends T.Tuple = []> 
extends
T.Object.Required<Eq.Minimal<F, Ts>> {}
declare namespace Eq {
  type Kind = Kind_<0>;
  /** equal | notEqual */
  interface Minimal<F extends Eq.Kind, Ts extends T.Tuple = []> {
    equal?: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => Type.Data.Bool;
    notEqual?: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => Type.Data.Bool;
  }
}
type Eq0<F extends Kind0> = Eq<F>;
type Eq1<F extends Kind1, T0> = Eq<F, [T0]>;
type Eq2<F extends Kind2, T0, T1> = Eq<F, [T0, T1]>;

let Eq: <F extends Eq.Kind, Ts extends T.Tuple>(minimal: Eq.Minimal<F, Ts>) => Eq<F, Ts>;
Eq = minimal => U.define(Eq => ({
  equal: a => b => Eq().notEqual(a)(b).not(),
  notEqual: a => b => Eq().equal(a)(b).not(),
  ...minimal,
}));
let Eq0: <F extends Kind0>(template: Eq.Minimal<F>) => Eq0<F>;
Eq0 = Eq;
let Eq1: <F extends Kind1, T0>(template: Eq.Minimal<F, [T0]>) => Eq1<F, T0>;
Eq1 = Eq;
let Eq2: <F extends Kind2, T0, T1>(template: Eq.Minimal<F, [T0, T1]>) => Eq2<F, T0, T1>;
Eq2 = Eq;

export {Eq, Eq0, Eq1, Eq2}