import * as Type from 'lib/Haskell/Type'
import * as U from 'lib/Util'

let maybe = Type.Data.Maybe.Just(new Type.Data.Int(11));
maybe = Type.Data.Maybe.Nothing();

(function () {
  U.apply(maybe.cata({
    //Just: (value, _) => Type.Data.Maybe.TypeClass.Control.Applicative.pure(value.sub(new Type.Data.Int(9))),
    Nothing: _ => Type.Data.Maybe.Just(Type.Data.Int.zero()),
    _: _ => _
  }))
  (U.apply_(_ => _))
  (U.apply_(_ => Type.Data.Maybe.TypeClass.GHC.Show(Type.Data.Int.TypeClass.GHC.Show).show(_)))
  (U.apply_(_ => _.toString()))
  (console.log)
})();