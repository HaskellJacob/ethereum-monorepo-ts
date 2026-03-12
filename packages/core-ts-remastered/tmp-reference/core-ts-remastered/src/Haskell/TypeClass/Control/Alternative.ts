import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Applicative} from 'lib/Haskell/TypeClass/Control/Applicative'

/** empty & pick(<|>) & some & many */
interface Alternative<F extends Alternative.Kind, Ts extends T.Tuple> 
extends
T.Object.Required<Alternative.Minimal<F, Ts>>,
Applicative<F, Ts> {
  some?: undefined;
  many?: undefined;
}
declare namespace Alternative {
  type Kind = Applicative.Kind;
  /** empty & pick(<|>) */
  interface Minimal<F extends Applicative.Kind, Ts extends T.Tuple>
  extends 
  Applicative.Minimal<F, Ts> {
    empty: () => HKT<F, Ts>;
    pick: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => HKT<F, Ts>;
  }
}
type Alternative1<F extends Kind1, T0> = Alternative<F, [T0]>;
type Alternative2<F extends Kind2, T0, T1> = Alternative<F, [T0, T1]>;

let Alternative = <F extends Alternative.Kind, Ts extends T.Tuple>(minimal: Alternative.Minimal<F, Ts>) => U.define<Alternative<F, Ts>>(Alternative => ({
  ...Applicative(minimal),
  ...minimal,
}));
let Alternative1: <F extends Kind1, T0>(minimal: Alternative.Minimal<F, [T0]>) => Alternative1<F, T0>;
Alternative1 = Alternative;
let Alternative2: <F extends Kind2, T0, T1>(minimal: Alternative.Minimal<F, [T0, T1]>) => Alternative2<F, T0, T1>;
Alternative2 = Alternative;

export {Alternative, Alternative1, Alternative2}