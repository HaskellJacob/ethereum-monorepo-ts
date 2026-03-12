import * as TypeClass from 'lib/Haskell/TypeClass'
import {String} from 'lib/Haskell/Type/Data/String'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Endo} from 'lib/Haskell/Type/Data/Monoid/Endo'

let Semigroup = (
  <T0>(
  ) =>
  TypeClass.Data.Semigroup1<'Data.Monoid.Endo', T0>({
    append: endo0 => endo1 => (
      endo0.newEndo(_ => endo0.apply()(endo1.apply()(_)))
    )
  })
);
let Monoid = (
  <T0>(
  ) =>
  TypeClass.Data.Monoid1<'Data.Monoid.Endo', T0>({
    ...Semigroup<T0>(),
    mempty: () => new (Endo<T0>())(),
  })
);

let Data = {
  Semigroup,
  Monoid,
};
let Control = {};
let GHC = {};

export {Data, Control, GHC}