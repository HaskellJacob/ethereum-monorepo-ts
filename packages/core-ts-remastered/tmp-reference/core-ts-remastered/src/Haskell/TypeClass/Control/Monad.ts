import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Applicative} from 'lib/Haskell/TypeClass/Control/Applicative'
import {Bind} from 'lib/Haskell/TypeClass/Control/Bind'

interface Monad<F extends Monad.Kind, Ts extends T.Tuple>
extends
T.Object.Required<Monad.Minimal<F, Ts>>,
Applicative<F, Ts>,
Bind<F, Ts> {
  return: this['pure'];
  ['fmap_Monad']: this['fmap'];
  ['apply_Monad']: this['apply'];
}
declare namespace Monad {
  type Kind = Applicative.Kind & Bind.Kind;
  interface Minimal<F extends Monad.Kind, Ts extends T.Tuple>
  extends
  Applicative.Minimal<F, Ts>,
  Bind.Minimal<F, Ts> {
  }
}
type Monad1<F extends Kind1, T0 = never> = Monad<F, [T0]>;
type Monad2<F extends Kind2, T0, T1 = never> = Monad<F, [T0, T1]>;

let Monad = <F extends Monad.Kind, Ts extends T.Tuple>(minimal: Monad.Minimal<F, Ts>) => U.define<Monad<F, Ts>>(Monad => ({
  ...Applicative(minimal),
  ...Bind(minimal),
  ...minimal,
  return: _0 => Monad().pure(_0),
  'fmap_Monad': fnAB => fA => (
    Monad().bind(fA)
    (a => (
      Monad().return(fnAB(a))
    ))
  ),
  'apply_Monad': fAB => fA => (
    Monad().bind(fAB)
    (fnAB => (
      Monad().bind(fA)
      (a => (
        Monad().return(fnAB(a))
      ))
    ))
  ),
}));
let Monad1: <F extends Kind1, T0 = never>(minimal: Monad.Minimal<F, [T0]>) => Monad1<F, T0>;
Monad1 = Monad;
let Monad2: <F extends Kind2, T0, T1 = never>(minimal: Monad.Minimal<F, [T0, T1]>) => Monad2<F, T0, T1>;
Monad2 = Monad;

export {Monad, Monad1, Monad2}