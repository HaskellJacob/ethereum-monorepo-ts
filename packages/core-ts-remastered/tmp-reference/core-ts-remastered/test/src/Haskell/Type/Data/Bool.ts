import * as Type from 'lib/Haskell/Type'

console.log(
  Type.Data.Bool.TypeClass.GHC.Show.show(
    Type.Data.Bool.and
    (Type.Data.Bool.True().not())
    (Type.Data.Bool.True())
  ).toString()
)