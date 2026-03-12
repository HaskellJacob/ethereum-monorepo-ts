import * as Law from 'lib/Haskell/Law'
import * as Type from 'lib/Haskell/Type'

let MaybeFunctorLaw = Law.Data.Functor(Type.Data.Maybe.TypeClass.Data.Functor);

console.log(
  MaybeFunctorLaw.identity<Type.Data.Int>({
    fA: Type.Data.Maybe.Just(new Type.Data.Int(3)),
    id0: _ => _,
    id1: _ => _,
  })
  (Type.Data.Maybe.TypeClass.Data.Eq(Type.Data.Int.TypeClass.Data.Eq).equal)
);

console.log(
  MaybeFunctorLaw.composition({
    fA: Type.Data.Maybe.Just(33),
    f: (_: number) => new Type.Data.String(`${_ + 1}`),
    g: (_: number) => _ * 2
  })
  (Type.Data.Maybe.TypeClass.Data.Eq(Type.Data.String.TypeClass.Data.Eq).equal)
)