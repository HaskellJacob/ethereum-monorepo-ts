import * as TypeClass from 'lib/Haskell/TypeClass'
import * as Type from 'lib/Haskell/Type'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Kleisli, KleisliWithMonad} from 'lib/Haskell/HigherKindedType/Kleisli'

let Functor = (
  TypeClass.Data.Functor1<'Data.Maybe'>({
    fmap: fAB => maybeA => maybeA.map(fAB),
  })
);
let Apply = (
  TypeClass.Control.Apply1<'Data.Maybe'>({
    ...Functor,
    apply: maybeAB => maybeA => (
      maybeAB.cata({
        Just: fAB => Functor.fmap(fAB)(maybeA),
        Nothing: () => maybeA.newNothing(),
      })
    ),
  })
);
let Applicative = (
  TypeClass.Control.Applicative1<'Data.Maybe'>({
    ...Apply,
    pure: a => Type.Data.Maybe.Just(a),
  })
);
let Bind = (
  TypeClass.Control.Bind1<'Data.Maybe'>({
    ...Apply,
    bind: maybeA => f => (
      maybeA.cata({
        Just: a => f(a),
        Nothing: () => Type.Data.Maybe.Nothing(),
      })
    )
  })
);
let Monad = (
  TypeClass.Control.Monad1<'Data.Maybe'>({
    ...Applicative,
    ...Bind,
  })
);
let Alternative = (
  <T0>(
  ) => TypeClass.Control.Alternative1<'Data.Maybe', T0>({
    ...Applicative,
    empty: () => Type.Data.Maybe.Nothing(),
    pick: maybe0 => maybe1 => (
      maybe0.cata({
        Nothing: () => maybe1,
        Just: () => maybe0,
      })
    ),
  })
);
let Show = (
  <
  F0 extends TypeClass.GHC.Show.Kind, Ts0 extends T.Tuple
  >(
    Show0: TypeClass.GHC.Show<F0, Ts0>
  ) => TypeClass.GHC.Show1<'Data.Maybe', TypeClass.HKT<F0, Ts0>>({
    show: maybe0 => (
      maybe0.cata({
        Just: value => new Type.Data.String('(Maybe.Just ').concat(Show0.show(value)).concat(new Type.Data.String(')')),
        Nothing: () => new Type.Data.String('(Maybe.Nothing)')
      })
    )
  })
);
let Eq = (
  <
  F0 extends TypeClass.Data.Eq.Kind, Ts0 extends T.Tuple
  >(
    Eq0: TypeClass.Data.Eq<F0, Ts0>
  ) => TypeClass.Data.Eq1<'Data.Maybe', TypeClass.HKT<F0, Ts0>>({
    equal: maybe0 => maybe1 => (
      maybe0.cata({
        Just: value0 => (
          maybe1.cata({
            Just: value1 => Eq0.equal(value0)(value1),
            Nothing: () => Type.Data.Bool.False(),
          })
        ),
        Nothing: () => (
          maybe1.cata({
            Just: value1 => Type.Data.Bool.False(),
            Nothing: () => Type.Data.Bool.True(),
          })
        ),
      })
    ),
  })
);

let Kleisli_Semigroupoid = (
  TypeClass.Control.Semigroupoid2<'Kleisli Data.Maybe'>({
    compose: kleisliBC => kleisliAB => kleisliBC.compose(kleisliAB),
  })
);
let Kleisli_Category = (
  TypeClass.Control.Category2<'Kleisli Data.Maybe'>({
    ...Kleisli_Semigroupoid,
    id: <A>() => (
      U.apply(Type.Data.Maybe.TypeClass.Control.Monad)
      (Monad => (
        KleisliWithMonad(Monad)((_: A) => Monad.return(_))
      ))
    ),
  })
);

let Data = {
  Functor,
  Eq,
};
let Control = {
  Apply,
  Applicative,
  Bind,
  Monad,
  Alternative,
};
let GHC = {
  Show,
};
let Kleisli = {
  Data: {},
  Control: {
    Semigroupoid: Kleisli_Semigroupoid,
    Category: Kleisli_Category,
  },
  GHC: {},
};

export {Data, Control, GHC, Kleisli}