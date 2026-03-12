import * as TypeClass from 'lib/Haskell/TypeClass'
import {String} from 'lib/Haskell/Type/Data/String'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Dual} from 'lib/Haskell/Type/Data/Monoid/Dual'

let Show = (
  <
  Kind0 extends TypeClass.GHC.Show.Kind, TS0 extends T.Tuple
  >(
    Show0: TypeClass.GHC.Show<Kind0, TS0>
  ) =>
  TypeClass.GHC.Show1<'Data.Monoid.Dual', TypeClass.HKT<Kind0, TS0>>({
    show: dual => Show0.show(dual.unwrap()),
  })
);
let Semigroup = (
  <
  Kind0 extends TypeClass.Data.Semigroup.Kind, TS0 extends T.Tuple
  >(
    Semigroup0: TypeClass.Data.Semigroup<Kind0, TS0>
  ) =>
  TypeClass.Data.Semigroup1<'Data.Monoid.Dual', TypeClass.HKT<Kind0, TS0>>({
    append: dual0 => dual1 => (
      dual0.newDual(Semigroup0.append(dual1.unwrap())(dual0.unwrap()))
    )
  })
);
let Monoid = (
  <
  Kind0 extends TypeClass.Data.Monoid.Kind, TS0 extends T.Tuple
  >(
    Monoid0: TypeClass.Data.Monoid<Kind0, TS0>
  ) =>
  TypeClass.Data.Monoid1<'Data.Monoid.Dual', TypeClass.HKT<Kind0, TS0>>({
    ...Semigroup(Monoid0),
    mempty: () => new (Dual<TypeClass.HKT<Kind0, TS0>>())(Monoid0.mempty()),
  })
);

let Data = {
  Semigroup,
  Monoid,
};
let Control = {};
let GHC = {
  Show
};

export {Data, Control, GHC}