import * as TypeClass from 'lib/Haskell/TypeClass'
import * as Type from 'lib/Haskell/Type'
import * as U from 'lib/Util'

let Semigroupoid = (
  TypeClass.Control.Semigroupoid2<'Data.Function2'>({
    compose: fBC => fAB => (
      fBC.compose(fAB)
    )
  })
);
let Category = (
  TypeClass.Control.Category2<'Data.Function2'>({
    ...Semigroupoid,
    id: <A>() => new (Type.Data.Function2<A, A>())(U.h('id')),
  })
);
let Arrow = (
  TypeClass.Control.Arrow2<'Data.Function2'>(U.define(Arrow => ({
    ...Category,
    arr: <A, B>(fnAB: (_: A) => B) => (
      new (Type.Data.Function2<A, B>())(fnAB)
    ),
    product: <A, B>(fAB: Type.Data.Function2<A, B>) => <C, D>(fCD: Type.Data.Function2<C, D>) => (
      Arrow().arr((tupleAC: Type.Data.Tuple<A, C>) => (
        tupleAC.bimap(fAB.unwrap(), fCD.unwrap())
      ))
    ),
  })))
);

let Control = {
  Semigroupoid, Category, Arrow,
};

export {Control}