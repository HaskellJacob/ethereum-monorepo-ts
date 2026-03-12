import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Ring} from 'lib/Haskell/TypeClass/Data/Ring'

interface Num<F extends Num.Kind, Ts extends T.Tuple = []>
extends
T.Object.Required<Num.Minimal<F, Ts>>,
Ring<F, Ts> {
}
declare namespace Num {
  type Kind = Ring.Kind;
  /** abs & signum */
  interface Minimal<F extends Num.Kind, Ts extends T.Tuple = []>
  extends
  Ring.Minimal<F, Ts> {
    abs: (_: HKT<F, Ts>) => HKT<F, Ts>;
    signum: (_: HKT<F, Ts>) => HKT<F, Ts>;
  }
}
type Num0<F extends Kind0> = Num<F>;
type Num1<F extends Kind1, T0> = Num<F, [T0]>;
type Num2<F extends Kind2, T0, T1> = Num<F, [T0, T1]>;

let Num: <F extends Num.Kind, Ts extends T.Tuple>(minimal: Num.Minimal<F, Ts>) => Num<F, Ts>;
Num = minimal => U.define(Num => ({
  ...Ring(minimal),
  ...minimal,
}));
let Num0: <F extends Kind0>(minimal: Num.Minimal<F>) => Num0<F>;
Num0 = Num;
let Num1: <F extends Kind1, T0>(minimal: Num.Minimal<F, [T0]>) => Num1<F, T0>;
Num1 = Num;
let Num2: <F extends Kind2, T0, T1>(minimal: Num.Minimal<F, [T0, T1]>) => Num2<F, T0, T1>;
Num2 = Num;

export {Num, Num0, Num1, Num2}