import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Monoid} from 'lib/Haskell/TypeClass/Data/Monoid'
import * as Type from 'lib/Haskell/Type'

interface Foldable<F extends Foldable.Kind, Ts extends T.Tuple>
extends
T.Object.Required<Foldable.Minimal<F, Ts>> {
  foldl?: <A, B>(_: (_: B) => (_: A) => B) => (_: B) => (_: HKT<F, [A, ...Ts]>) => B;
  fold?: (
    <F0 extends Monoid.Kind, Ts0 extends T.Tuple>(_: Monoid<F0, Ts0>) =>
    (_: HKT<F, [HKT<F0, Ts0>, ...Ts]>) => HKT<F0, Ts0>
  );
}
declare namespace Foldable {
  type Kind = Kind_<1>;
  /** foldMap | foldr */
  interface Minimal<F extends Foldable.Kind, Ts extends T.Tuple> {
    foldMap?: (
      <F0 extends Monoid.Kind, Ts0 extends T.Tuple>(_: Monoid<F0, Ts0>) =>
      <A>(_: (_: A) => HKT<F0, Ts0>) => (_: HKT<F, [A, ...Ts]>) => HKT<F0, Ts0>
    );
    foldr?: <A, B>(_: (_: A) => (_: B) => B) => (_: B) => (_: HKT<F, [A, ...Ts]>) => B;
  }
}
type Foldable1<F extends Kind1, T0 = never> = Foldable<F, [T0]>;
type Foldable2<F extends Kind2, T0 = never, T1 = never> = Foldable<F, [T0, T1]>;

let Foldable = <F extends Foldable.Kind, Ts extends T.Tuple>(minimal: Foldable.Minimal<F, Ts>) => U.define<Foldable<F, Ts>>(Foldable => ({
  foldMap: <F0 extends Monoid.Kind, Ts0 extends T.Tuple>(Monoid: Monoid<F0, Ts0>) => <A>(fn: (_: A) => HKT<F0, Ts0>) => (fA: HKT<F, [A, ...Ts]>) => (
    Foldable().foldr<A, HKT<F0, Ts0>>
    (a => b => Monoid.append(fn(a))(b))
    (Monoid.mempty())
    (fA)
  ),
  foldr: <A, B>(fnABB: (_: A) => (_: B) => B) => (b: B) => (fA: HKT<F, [A, ...Ts]>) => (
    U.apply(
      Foldable().foldMap
      (Type.Data.Monoid.Endo.TypeClass.Data.Monoid<B>())
      <A>(a => new (Type.Data.Monoid.Endo<B>())(fnABB(a)))
      (fA)
    )
    (endoB => endoB.unwrap()(b))
  ),
  foldl: <A, B>(fnBAB: (_: B) => (_: A) => B) => (b: B) => (fA: HKT<F, [A, ...Ts]>) => (
    U.apply(
      Foldable().foldMap
      (Type.Data.Monoid.Dual.TypeClass.Data.Monoid(Type.Data.Monoid.Endo.TypeClass.Data.Monoid<B>()))
      <A>(a => (
        new (Type.Data.Monoid.Dual<Type.Data.Monoid.Endo<B>>())(
          new (Type.Data.Monoid.Endo<B>())(
            U.h('flip')(fnBAB)(a)
          )
        )
      ))
      (fA)
    )
    (dualEndoB => dualEndoB.unwrap().unwrap()(b))
  ),
  fold: _ => Foldable().foldMap(_)(_ => _),
  ...minimal,
}));