import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'

interface Semigroup<F extends Semigroup.Kind, Ts extends T.Tuple>
extends
T.Object.Required<Semigroup.Minimal<F, Ts>> {
  ['(<>)']: this['append'];
}
declare namespace Semigroup {
  type Kind = Kind_<0>;
  /** append(<>) */
  interface Minimal<F extends Semigroup.Kind, Ts extends T.Tuple> {
    append: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => HKT<F, Ts>;
  }
}
type Semigroup0<F extends Kind0> = Semigroup<F, []>;
type Semigroup1<F extends Kind1, T0> = Semigroup<F, [T0]>;
type Semigroup2<F extends Kind2, T0, T1> = Semigroup<F, [T0, T1]>;

let Semigroup = <F extends Semigroup.Kind, Ts extends T.Tuple>(minimal: Semigroup.Minimal<F, Ts>) => U.define<Semigroup<F, Ts>>(Semigroup => ({
  ...minimal,
  '(<>)': _ => Semigroup().append(_),
}));
let Semigroup0: <F extends Kind0>(minimal: Semigroup.Minimal<F, []>) => Semigroup0<F>;
Semigroup0 = Semigroup;
let Semigroup1: <F extends Kind1, T0>(minimal: Semigroup.Minimal<F, [T0]>) => Semigroup1<F, T0>;
Semigroup1 = Semigroup;
let Semigroup2: <F extends Kind2, T0, T1>(minimal: Semigroup.Minimal<F, [T0, T1]>) => Semigroup2<F, T0, T1>;
Semigroup2 = Semigroup;

export {Semigroup, Semigroup0, Semigroup1, Semigroup2}