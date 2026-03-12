import { Kind1, Kind2, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import { Applicative } from 'lib/Haskell/TypeClass/Control/Applicative';
/** empty & pick(<|>) & some & many */
interface Alternative<F extends Alternative.Kind, Ts extends T.Tuple> extends T.Object.Required<Alternative.Minimal<F, Ts>>, Applicative<F, Ts> {
    some?: undefined;
    many?: undefined;
}
declare namespace Alternative {
    type Kind = Applicative.Kind;
    /** empty & pick(<|>) */
    interface Minimal<F extends Applicative.Kind, Ts extends T.Tuple> extends Applicative.Minimal<F, Ts> {
        empty: () => HKT<F, Ts>;
        pick: (_: HKT<F, Ts>) => (_: HKT<F, Ts>) => HKT<F, Ts>;
    }
}
declare type Alternative1<F extends Kind1, T0> = Alternative<F, [T0]>;
declare type Alternative2<F extends Kind2, T0, T1> = Alternative<F, [T0, T1]>;
declare let Alternative: <F extends keyof import("lib/Haskell/TypeClass/HKT").Kind1ToHKT1<any> | keyof import("lib/Haskell/TypeClass/HKT").Kind2ToHKT2<any, any> | keyof import("lib/Haskell/TypeClass/HKT").Kind3ToHKT3<any, any, any>, Ts extends any[]>(minimal: Alternative.Minimal<F, Ts>) => Alternative<F, Ts>;
declare let Alternative1: <F extends Kind1, T0>(minimal: Alternative.Minimal<F, [T0]>) => Alternative1<F, T0>;
declare let Alternative2: <F extends Kind2, T0, T1>(minimal: Alternative.Minimal<F, [T0, T1]>) => Alternative2<F, T0, T1>;
export { Alternative, Alternative1, Alternative2 };
