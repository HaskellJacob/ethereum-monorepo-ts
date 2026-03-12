import * as Type from 'lib/Haskell/Type'

console.log(
  new (Type.Data.UnionString<'a' | 'bs'>())('bs').cata({
    a: () => 33 as 33,
    bs: () => 22 as 22,
  })
);
console.log({
  UnionString: new (Type.Data.UnionString<'a' | 'bs'>())('bs').UnionString('UnionString')
})