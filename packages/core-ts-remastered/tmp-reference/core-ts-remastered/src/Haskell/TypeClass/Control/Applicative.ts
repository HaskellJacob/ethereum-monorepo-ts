import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Apply} from 'lib/Haskell/TypeClass/Control/Apply'

interface Applicative<F extends Applicative.Kind, Ts extends T.Tuple> 
extends
T.Object.Required<Applicative.Minimal<F, Ts>>,
Apply<F, Ts> {
}
declare namespace Applicative {
  type Kind = Apply.Kind;
  /** pure */
  interface Minimal<F extends Applicative.Kind, Ts extends T.Tuple>
  extends 
  Apply.Minimal<F, Ts> {
    pure: <A>(_: A) => HKT<F, [A, ...Ts]>;
  }
}
type Applicative1<F extends Kind1, T0 = never> = Applicative<F, [T0]>;
type Applicative2<F extends Kind2, T0, T1 = never> = Applicative<F, [T0, T1]>;

let Applicative = <F extends Applicative.Kind, Ts extends T.Tuple>(minimal: Applicative.Minimal<F, Ts>) => U.define<Applicative<F, Ts>>(Applicative => ({
  ...Apply(minimal),
  ...minimal,
}));
let Applicative1: <F extends Kind1, T0 = never>(minimal: Applicative.Minimal<F, [T0]>) => Applicative1<F, T0>;
Applicative1 = Applicative;
let Applicative2: <F extends Kind2, T0, T1 = never>(minimal: Applicative.Minimal<F, [T0, T1]>) => Applicative2<F, T0, T1>;
Applicative2 = Applicative;

export {Applicative, Applicative1, Applicative2}