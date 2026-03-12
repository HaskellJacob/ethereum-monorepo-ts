import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Semigroup} from 'lib/Haskell/TypeClass/Data/Semigroup'

interface Monoid<F extends Monoid.Kind, Ts extends T.Tuple>
extends
T.Object.Required<Monoid.Minimal<F, Ts>>,
Semigroup<F, Ts> {
}
declare namespace Monoid {
  type Kind = Semigroup.Kind;
  /** mempty */
  interface Minimal<F extends Monoid.Kind, Ts extends T.Tuple>
  extends
  Semigroup.Minimal<F, Ts> {
    mempty: () => HKT<F, Ts>;
  }
}
type Monoid0<F extends Kind0> = Monoid<F, []>;
type Monoid1<F extends Kind1, T0> = Monoid<F, [T0]>;
type Monoid2<F extends Kind2, T0, T1> = Monoid<F, [T0, T1]>;

let Monoid = <F extends Monoid.Kind, Ts extends T.Tuple>(minimal: Monoid.Minimal<F, Ts>) => U.define<Monoid<F, Ts>>(Monoid => ({
  ...Semigroup(minimal),
  ...minimal,
}));
let Monoid0: <F extends Kind0>(minimal: Monoid.Minimal<F, []>) => Monoid0<F>;
Monoid0 = Monoid;
let Monoid1: <F extends Kind1, T0>(minimal: Monoid.Minimal<F, [T0]>) => Monoid1<F, T0>;
Monoid1 = Monoid;
let Monoid2: <F extends Kind2, T0, T1>(minimal: Monoid.Minimal<F, [T0, T1]>) => Monoid2<F, T0, T1>;
Monoid2 = Monoid;

export {Monoid, Monoid0, Monoid1, Monoid2}