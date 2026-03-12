import * as TypeClass from 'lib/Haskell/TypeClass'
import * as Type from 'lib/Haskell/Type'
import * as T from 'lib/Type'
import * as U from 'lib/Util'

interface Kleisli<F extends TypeClass.Control.Monad.Kind, Ts extends T.Tuple, T0, T1> {
  run: (_: T0) => TypeClass.HKT<F, [T1, ...Ts]>;
  compose: (
    (_: TypeClass.Control.Monad<F, T.Tuple>) =>
    <T2>(_: Kleisli<F, Ts, T2, T0>) => Kleisli<F, Ts, T2, T1>
  )
}
let Kleisli: <F extends TypeClass.Control.Monad.Kind, Ts extends T.Tuple, T0, T1>(run: (_: T0) => TypeClass.HKT<F, [T1, ...Ts]>) => Kleisli<F, Ts, T0, T1>;
Kleisli = (
  <F extends TypeClass.Control.Monad.Kind, Ts extends T.Tuple, T0, T1>(run: (_: T0) => TypeClass.HKT<F, [T1, ...Ts]>) => U.define<Kleisli<F, Ts, T0, T1>>(Kleisli_ => ({
    run,
    compose: (Monad: TypeClass.Control.Monad<F, Ts>) => <T2>(k: Kleisli<F, Ts, T2, T0>) => (
      Kleisli<F, Ts, T2, T1>(t2 => (
        U.apply(k.run(t2))
        (U.apply_(lhs => Monad.bind(lhs)(run)))
        (_ => _)
      ))
    ),
  }))
);
interface Kleisli_<F extends TypeClass.Control.Monad.Kind, Ts extends T.Tuple, T0, T1> {
  run: (_: T0) => TypeClass.HKT<F, [T1, ...Ts]>;
  compose: (
    <T2>(_: Kleisli_<F, Ts, T2, T0>) => Kleisli_<F, Ts, T2, T1>
  )
}
let Kleisli_ = <F extends TypeClass.Control.Monad.Kind, Ts extends T.Tuple>(Monad: TypeClass.Control.Monad<F, Ts>) => <T0, T1>(run: (_: T0) => TypeClass.HKT<F, [T1, ...Ts]>) => U.define<Kleisli_<F, Ts, T0, T1>>(() => ({
  run,
  compose: <T2>(k: Kleisli_<F, Ts, T2, T0>) => (
    Kleisli_<F, Ts>(Monad)<T2, T1>(t2 => (
      U.apply(k.run(t2))
      (U.apply_(lhs => Monad.bind(lhs)(run)))
      (_ => _)
    ))
  ),
}));

let k: Kleisli<'Data.Maybe', [], 1, 2> = U.placeholder();
k.run
k.compose
k.compose(U.placeholder())<5>(U.placeholder()).compose

let k0 = Kleisli<'Data.Maybe', [never], 1, 2>((value: 1) => Type.Data.Maybe.Just((value * 2) as 2));