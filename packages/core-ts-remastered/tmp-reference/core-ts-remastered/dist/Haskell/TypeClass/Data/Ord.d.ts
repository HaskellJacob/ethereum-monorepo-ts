import { Kind0, Kind1, Kind2, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import * as Type from 'lib/Haskell/Type';
import { Eq } from 'lib/Haskell/TypeClass/Data/Eq';
/** compare & lte & lt & gt & gte & min & max & clamp & between */
interface Ord<F extends Ord.Kind, Ts extends T.Tuple = []> extends T.Object.Required<Ord.Minimal<F, Ts>>, Eq<F, Ts> {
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
    interface Minimal<F extends Ord.Kind, Ts extends T.Tuple = []> extends Eq.Minimal<F, Ts> {
        compare?: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => Type.Data.Ordering;
        lte?: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => Type.Data.Bool;
    }
}
declare type Ord0<F extends Kind0> = Ord<F>;
declare type Ord1<F extends Kind1, T0> = Ord<F, [T0]>;
declare type Ord2<F extends Kind2, T0, T1> = Ord<F, [T0, T1]>;
declare let Ord: <F extends Ord.Kind, Ts extends T.Tuple>(minimal: Ord.Minimal<F, Ts>) => Ord<F, Ts>;
declare let Ord0: <F extends Kind0>(template: Ord.Minimal<F>) => Ord0<F>;
declare let Ord1: <F extends Kind1, T0>(template: Ord.Minimal<F, [T0]>) => Ord1<F, T0>;
declare let Ord2: <F extends Kind2, T0, T1>(template: Ord.Minimal<F, [T0, T1]>) => Ord2<F, T0, T1>;
export { Ord, Ord0, Ord1, Ord2 };
