import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'

/** fmap(<$>) & lfmap(<$) & rfmap($>) & ffmap(<&>) */
interface Functor<F extends Functor.Kind, Ts extends T.Tuple> 
extends 
T.Object.Required<Functor.Minimal<F, Ts>> {
  ['(<$>)']: this['fmap'];
  lfmap: <A>(_: A) => <B>(_: HKT<F, [B, ...Ts]>) => HKT<F, [A, ...Ts]>;
  rfmap: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: B) => HKT<F, [B, ...Ts]>;
  ffmap: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: (_: A) => B) => HKT<F, [B, ...Ts]>;
}
declare namespace Functor {
  type Kind = Kind_<1>;
  /** fmap(<$>) */
  interface Minimal<F extends Functor.Kind, Ts extends T.Tuple> {
    fmap: <A, B>(_: (_: A) => B) => (_: HKT<F, [A, ...Ts]>) => HKT<F, [B, ...Ts]>;
  }
}
type Functor1<F extends Kind1, T0 = never> = Functor<F, [T0]>;
type Functor2<F extends Kind2, T0, T1 = never> = Functor<F, [T0, T1]>;

let Functor: <F extends Functor.Kind, Ts extends T.Tuple>(minimal: Functor.Minimal<F, Ts>) => Functor<F, Ts>;
Functor = <F extends Functor.Kind, Ts extends T.Tuple>(minimal: Functor.Minimal<F, Ts>) => U.define<Functor<F, Ts>>(Functor => ({
  ...minimal,
  '(<$>)': _ => Functor().fmap(_),
  lfmap: a => (
    U.apply(a)
    (U.apply_(U.h('const')))
    (U.apply_(Functor().fmap))
    (_ => _)
  ),
  rfmap: <A>(_0: HKT<F, [A, ...Ts]>) => <B>(_1: B) => (
    U.apply(Functor().lfmap)
    (U.apply_(_ => (_0: B) => (_1: HKT<F, [A, ...Ts]>) => _(_0)(_1)))
    (U.apply_(U.h('flip')))
    (_ => _(_0)(_1))
  ),
  ffmap: <A>(_0: HKT<F, [A, ...Ts]>) => <B>(_1: (_: A) => B) => (
    U.apply(Functor().fmap)
    (U.apply_(_ => (_0: (_: A) => B) => (_1: HKT<F, [A, ...Ts]>) => _(_0)(_1)))
    (_ => _(_1)(_0))
  ),
}));
let Functor1: <F extends Kind1, T0 = never>(minimal: Functor.Minimal<F, [T0]>) => Functor1<F, T0>;
Functor1 = Functor;
let Functor2: <F extends Kind2, T0, T1 = never>(minimal: Functor.Minimal<F, [T0, T1]>) => Functor2<F, T0, T1>;
Functor2 = Functor;

export {Functor, Functor1, Functor2}