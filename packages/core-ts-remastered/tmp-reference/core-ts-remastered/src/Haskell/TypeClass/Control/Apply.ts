import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Functor} from 'lib/Haskell/TypeClass/Data/Functor'

/** apply(<*>) & liftA2 & applyFst(<*) & applySnd(*>) */
interface Apply<F extends Apply.Kind, Ts extends T.Tuple> 
extends 
T.Object.Required<Apply.Minimal<F, Ts>>,
Functor<F, Ts> {
  ['<*>']: this['apply'];
  applyFst: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: HKT<F, [B, ...Ts]>) => HKT<F, [A, ...Ts]>;
  applySnd: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: HKT<F, [B, ...Ts]>) => HKT<F, [B, ...Ts]>;
}
declare namespace Apply {
  type Kind = Functor.Kind;
  /** (apply(<*>) | liftA2) */
  interface Minimal<F extends Apply.Kind, Ts extends T.Tuple>
  extends
  Functor.Minimal<F, Ts> {
    apply?: <A, B>(_: HKT<F, [(_: A) => B, ...Ts]>) => (_: HKT<F, [A, ...Ts]>) => HKT<F, [B, ...Ts]>;
    liftA2?: <A, B, C>(_: (_: A) => (_: B) => C) => (_: HKT<F, [A, ...Ts]>) => (_: HKT<F, [B, ...Ts]>) => HKT<F, [C, ...Ts]>
  }
}
type Apply1<F extends Kind1, T0 = never> = Apply<F, [T0]>;
type Apply2<F extends Kind2, T0, T1 = never> = Apply<F, [T0, T1]>;

let Apply: <F extends Apply.Kind, Ts extends T.Tuple>(minimal: Apply.Minimal<F, Ts>) => Apply<F, Ts>;
Apply = <F extends Apply.Kind, Ts extends T.Tuple>(minimal: Apply.Minimal<F, Ts>) => U.define<Apply<F, Ts>>(Apply => ({
  apply: <A, B>(_0: HKT<F, [(_: A) => B, ...Ts]>) => (_1: HKT<F, [A, ...Ts]>) => (
    Apply().liftA2((_: (_: A) => B) => _)(_0)(_1)
  ),
  liftA2: <A, B, C>(fnABC: (_: A) => (_: B) => C) => (fA: HKT<F, [A, ...Ts]>) => (
    U.apply(fA)
    (U.apply_(Apply().fmap(fnABC)))
    (U.apply_(Apply().apply))
    (_ => _)
  ),
  ...Functor(minimal),
  ...minimal,
  '<*>': _ => Apply().apply(_),
  applyFst: <A>(fA: HKT<F, [A, ...Ts]>) => <B>(fB: HKT<F, [B, ...Ts]>) => (
    U.apply()
    (U.apply_(() => Apply().liftA2<A, B, A>(U.h('const'))))
    (_ => _(fA)(fB))
  ),
  applySnd: <A>(fA: HKT<F, [A, ...Ts]>) => <B>(fB: HKT<F, [B, ...Ts]>) => (
    U.apply(U.placeholder())
    (U.apply_(() => Apply().lfmap((_: B) => _)(fA)))
    (U.apply_(_ => Apply().apply(_)(fB)))
    (_ => _)
  ),
}));
let Apply1: <F extends Kind1, T0 = never>(minimal: Apply.Minimal<F, [T0]>) => Apply1<F, T0>;
Apply1 = Apply;
let Apply2: <F extends Kind2, T0, T1 = never>(minimal: Apply.Minimal<F, [T0, T1]>) => Apply2<F, T0, T1>;
Apply1 = Apply;

export {Apply, Apply1, Apply2}