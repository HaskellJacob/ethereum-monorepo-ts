import * as Type from 'lib/Haskell/Type'
import * as U from 'lib/Util'
import {KleisliWithMonad} from 'lib/Haskell/HigherKindedType/Kleisli'

let Kleisli = KleisliWithMonad(Type.Data.Maybe.TypeClass.Control.Monad);
U.apply(Kleisli((a: number) => Type.Data.Maybe.Just(new Type.Data.String(`${a * 2}`))))
(U.apply_(lhs => lhs.compose(Kleisli((as: [number]) => Type.Data.Maybe.Just(as[0] * 3)))))
(U.apply_(rhs => Kleisli((a: Type.Data.String) => Type.Data.Maybe.Just(new Type.Data.Int(Number(a.toString())))).compose(rhs)))
(U.apply_(kleisli => kleisli.run([33])))
(U.apply_(maybe => Type.Data.Maybe.TypeClass.GHC.Show(Type.Data.Int.TypeClass.GHC.Show).show(maybe)))
(U.apply_(string => console.log(string.toString())))
(_ => _);