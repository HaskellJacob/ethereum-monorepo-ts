import * as TypeClass from 'lib/Haskell/TypeClass'
import * as Type from 'lib/Haskell/Type'
import * as T from 'lib/Type'
import * as U from 'lib/Util'

interface Kleisli<F extends TypeClass.Kind, Ts extends T.Tuple, T0, T1> {
  run: (_: T0) => TypeClass.HKT<F, [T1, ...Ts]>;
  compose: (
    <T2>(_: Kleisli<F, Ts, T2, T0>) => Kleisli<F, Ts, T2, T1>
  )
}

let KleisliWithMonad: (
  <F extends TypeClass.Control.Monad.Kind, Ts extends T.Tuple>(Monad: TypeClass.Control.Monad<F, Ts>) => 
  <T0, T1>(run: (_: T0) => TypeClass.HKT<F, [T1, ...Ts]>) =>
  Kleisli<F, Ts, T0, T1>
);
KleisliWithMonad = (
  <F extends TypeClass.Control.Monad.Kind, Ts extends T.Tuple>(Monad: TypeClass.Control.Monad<F, Ts>) => 
  <T0, T1>(run: (_: T0) => TypeClass.HKT<F, [T1, ...Ts]>) => 
  U.define<Kleisli<F, Ts, T0, T1>>(() => ({
    run,
    compose: <T2>(k: Kleisli<F, Ts, T2, T0>) => (
      KleisliWithMonad<F, Ts>(Monad)<T2, T1>(t2 => (
        U.apply(k.run(t2))
        (U.apply_(lhs => Monad.bind(lhs)(run)))
        (_ => _)
      ))
    ),
  }))
);

export {
  Kleisli,
  KleisliWithMonad,
}