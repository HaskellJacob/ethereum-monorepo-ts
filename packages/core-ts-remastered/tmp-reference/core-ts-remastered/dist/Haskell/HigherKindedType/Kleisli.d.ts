import * as TypeClass from 'lib/Haskell/TypeClass';
import * as T from 'lib/Type';
interface Kleisli<F extends TypeClass.Kind, Ts extends T.Tuple, T0, T1> {
    run: (_: T0) => TypeClass.HKT<F, [T1, ...Ts]>;
    compose: (<T2>(_: Kleisli<F, Ts, T2, T0>) => Kleisli<F, Ts, T2, T1>);
}
declare let KleisliWithMonad: (<F extends TypeClass.Control.Monad.Kind, Ts extends T.Tuple>(Monad: TypeClass.Control.Monad<F, Ts>) => <T0, T1>(run: (_: T0) => TypeClass.HKT<F, [T1, ...Ts]>) => Kleisli<F, Ts, T0, T1>);
export { Kleisli, KleisliWithMonad, };
