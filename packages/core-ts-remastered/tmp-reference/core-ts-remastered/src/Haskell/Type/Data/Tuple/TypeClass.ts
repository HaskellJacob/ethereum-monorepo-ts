import * as TypeClass from 'lib/Haskell/TypeClass'
import {String} from 'lib/Haskell/Type/Data/String'
import {Bool} from 'lib/Haskell/Type/Data/Bool'
import {Maybe} from 'lib/Haskell/Type/Data/Maybe'
import * as T from 'lib/Type'
import * as U from 'lib/Util'

let Functor = (
  <T0>(
  ) => TypeClass.Data.Functor2<'Data.Tuple T1 T0', T0>({
    fmap: fAB => tuple => (
      tuple.newTuple(tuple.fst(), fAB(tuple.snd()))
    ),
  })
);
let Show = (
  <
  Kind0 extends TypeClass.GHC.Show.Kind, TS0 extends T.Tuple,
  Kind1 extends TypeClass.GHC.Show.Kind, TS1 extends T.Tuple
  >(
    Show0: TypeClass.GHC.Show<Kind0, TS0>,
    Show1: TypeClass.GHC.Show<Kind1, TS1>
  ) => TypeClass.GHC.Show2<'Data.Tuple', TypeClass.HKT<Kind0, TS0>, TypeClass.HKT<Kind1, TS1>>({
    show: tuple => (
      new String('(Tuple ').concat(Show0.show(tuple.fst())).concat(new String(' ')).concat(Show1.show(tuple.snd())).concat(new String(')'))
    )
  })
);
let Eq = (
  <
  Kind0 extends TypeClass.Data.Eq.Kind, TS0 extends T.Tuple,
  Kind1 extends TypeClass.Data.Eq.Kind, TS1 extends T.Tuple
  >(
    Eq0: TypeClass.Data.Eq<Kind0, TS0>,
    Eq1: TypeClass.Data.Eq<Kind1, TS1>
  ) => TypeClass.Data.Eq2<'Data.Tuple', TypeClass.HKT<Kind0, TS0>, TypeClass.HKT<Kind1, TS1>>({
    equal: tuple0 => tuple1 => (
      Eq0.equal(tuple0.fst())(tuple1.fst()).cata({
        True: () => Eq1.equal(tuple0.snd())(tuple1.snd()),
        False: () => Bool.False(),
      })
    )
  })
);
let Ord = (
  <
  Kind0 extends TypeClass.Data.Ord.Kind, TS0 extends T.Tuple,
  Kind1 extends TypeClass.Data.Ord.Kind, TS1 extends T.Tuple
  >(
    Ord0: TypeClass.Data.Ord<Kind0, TS0>,
    Ord1: TypeClass.Data.Ord<Kind1, TS1>
  ) => TypeClass.Data.Ord2<'Data.Tuple', TypeClass.HKT<Kind0, TS0>, TypeClass.HKT<Kind1, TS1>>({
    compare: tuple0 => tuple1 => (
      Ord0.compare(tuple0.fst())(tuple1.fst()).cata({
        EQ: () => Ord1.compare(tuple0.snd())(tuple1.snd()),
        _: _ => _,
      })
    )
  })
);
let Semigroupoid = (
  <T0, T1>(
  ) => TypeClass.Control.Semigroupoid2<'Data.Tuple', T0, T1>({
    compose: tupleBC => tupleAB => (
      tupleAB.newTuple(tupleAB.fst(), tupleBC.snd())
    ),
  })
);

let Data = {
  Functor,
  Eq,
  Ord,
};
let Control = {
  Semigroupoid,
};
let GHC = {
  Show,
};

export {Data, Control, GHC}