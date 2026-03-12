import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import * as Type from 'lib/Haskell/Type'
import {Eq} from 'lib/Haskell/TypeClass/Data/Eq'

/** compare & lte & lt & gt & gte & min & max & clamp & between */
interface Ord<F extends Ord.Kind, Ts extends T.Tuple = []> 
extends
T.Object.Required<Ord.Minimal<F, Ts>>,
Eq<F, Ts> {
  lt: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => Type.Data.Bool;
  gt: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => Type.Data.Bool;
  gte: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => Type.Data.Bool;
  min: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => HKT<F, Ts>;
  max: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => HKT<F, Ts>;
  clamp: (min: HKT<F, Ts>) => (max: HKT<F, Ts>) => (target: HKT<F, Ts>) => HKT<F, Ts>;
  between: (min: HKT<F, Ts>) => (max: HKT<F, Ts>) => (target: HKT<F, Ts>) => Type.Data.Bool;
}
declare namespace Ord {
  type Kind = Eq.Kind;
  /** compare | lte */
  interface Minimal<F extends Ord.Kind, Ts extends T.Tuple = []>
  extends
  Eq.Minimal<F, Ts> {
    compare?: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => Type.Data.Ordering;
    lte?: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => Type.Data.Bool;
  }
}
type Ord0<F extends Kind0> = Ord<F>;
type Ord1<F extends Kind1, T0> = Ord<F, [T0]>;
type Ord2<F extends Kind2, T0, T1> = Ord<F, [T0, T1]>;

let Ord: <F extends Ord.Kind, Ts extends T.Tuple>(minimal: Ord.Minimal<F, Ts>) => Ord<F, Ts>;
Ord = minimal => U.define(Ord => ({
  compare: a => b => (
    Ord().equal(a)(b).cata({
      True: () => Type.Data.Ordering.EQ(),
      False: () => (
        Ord().lte(a)(b).cata({
          True: () => Type.Data.Ordering.LT(),
          False: () => Type.Data.Ordering.GT(),
        })
      )
    })
  ),
  lte: a => b => (
    Ord().compare(a)(b).cata({
      GT: () => Type.Data.Bool.False(),
      _: () => Type.Data.Bool.True(),
    })
  ),
  ...Eq(minimal),
  ...minimal,
  lt: a => b => (
    Ord().compare(a)(b).cata({
      LT: () => Type.Data.Bool.True(),
      _: () => Type.Data.Bool.False(),
    })
  ),
  gt: a => b => (
    Ord().compare(a)(b).cata({
      GT: () => Type.Data.Bool.True(),
      _: () => Type.Data.Bool.False(),
    })
  ),
  gte: a => b => (
    Ord().compare(a)(b).cata({
      LT: () => Type.Data.Bool.False(),
      _: () => Type.Data.Bool.True(),
    })
  ),
  min: a => b => (
    Ord().lte(a)(b).cata({
      True: () => a,
      False: () => b,
    })
  ),
  max: a => b => (
    Ord().lte(b)(a).cata({
      True: () => a,
      False: () => b,
    })
  ),
  clamp: min => max => target => (
    Ord().lte(target)(min).cata({
      True: () => min,
      False: () => (
        Ord().lte(max)(target).cata({
          True: () => max,
          False: () => target,
        })
      ),
    })
  ),
  between: min => max => target => (
    Ord().equal
    (target)
    (Ord().clamp(min)(max)(target))
  ),
}));
let Ord0: <F extends Kind0>(template: Ord.Minimal<F>) => Ord0<F>;
Ord0 = Ord;
let Ord1: <F extends Kind1, T0>(template: Ord.Minimal<F, [T0]>) => Ord1<F, T0>;
Ord1 = Ord;
let Ord2: <F extends Kind2, T0, T1>(template: Ord.Minimal<F, [T0, T1]>) => Ord2<F, T0, T1>;
Ord2 = Ord;

export {Ord, Ord0, Ord1, Ord2}