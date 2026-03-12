import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'

/** bimap & lmap & first & rmap & second */
interface Bifunctor<F extends Bifunctor.Kind, Ts extends T.Tuple>
extends
T.Object.Required<Bifunctor.Minimal<F, Ts>> {
  lmap: <A, B>(_: (_: A) => B) => <C>(_: HKT<F, [A, C, ...Ts]>) => HKT<F, [B, C, ...Ts]>;
  first: this['lmap'];
  rmap: <B, C>(_: (_: B) => C) => <A>(_: HKT<F, [A, B, ...Ts]>) => HKT<F, [A, C, ...Ts]>;
  second: this['rmap'];
}
declare namespace Bifunctor {
  type Kind = Kind_<2>;
  /** bimap */
  interface Minimal<F extends Bifunctor.Kind, Ts extends T.Tuple> {
    bimap: <A, B>(_: (_: A) => B) => <C, D>(_: (_: C) => D) => (_: HKT<F, [A, C, ...Ts]>) => HKT<F, [B, D, ...Ts]>;
  }
}
type Bifunctor2<F extends Kind2, T0 = never, T1 = never> = Bifunctor<F, [T0, T1]>;

let Bifunctor = <F extends Bifunctor.Kind, Ts extends T.Tuple>(minimal: Bifunctor.Minimal<F, Ts>) => U.define<Bifunctor<F, Ts>>(Bifunctor => ({
  ...minimal,
  lmap: <A, B>(fnAB: (_: A) => B) => <C>(fAC: HKT<F, [A, C, ...Ts]>) => (
    Bifunctor().bimap(fnAB)((_: C) => _)(fAC)
  ),
  first: _ => Bifunctor().lmap(_),
  rmap: <B, C>(fnBC: (_: B) => C) => <A>(fAB: HKT<F, [A, B, ...Ts]>) => (
    Bifunctor().bimap((_: A) => _)(fnBC)(fAB)
  ),
  second: _ => Bifunctor().rmap(_),
}));
let Bifunctor2: <F extends Kind2, T0 = never, T1 = never>(minimal: Bifunctor.Minimal<F, [T0, T1]>) => Bifunctor2<F, T0, T1>;
Bifunctor2 = Bifunctor;

export {Bifunctor, Bifunctor2}