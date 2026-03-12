import * as Type from 'lib/Haskell/Type'
import * as TypeClass from 'lib/Haskell/TypeClass'
import * as U from 'lib/Util'

let maybe = Type.Data.Maybe.Just(4);
//maybe = Type.Data.Maybe.Nothing();
let maybe0 = Type.Data.Maybe.TypeClass.Data.Functor.fmap((value: number) => new Type.Data.String(`${value * 2}`))(maybe);
let string0 = (
  Type.Data.Maybe.TypeClass.GHC.Show(
    Type.Data.String.TypeClass.GHC.Show
  ).show(maybe0)
)
console.log(string0.toString());

let maybe1 = (
  Type.Data.Maybe.TypeClass.Control.Apply.liftA2((a: number) => (b: number) => new Type.Data.String(`${a * b}`))
  (Type.Data.Maybe.Just(4))
  (Type.Data.Maybe.Just(6))
);
let string1 = (
  Type.Data.Maybe.TypeClass.GHC.Show(
    Type.Data.String.TypeClass.GHC.Show
  ).show(maybe1)
)
console.log(string1.toString());