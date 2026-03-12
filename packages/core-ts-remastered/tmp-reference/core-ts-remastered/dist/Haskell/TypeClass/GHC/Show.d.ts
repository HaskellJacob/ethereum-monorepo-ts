import { Kind0, Kind1, Kind2, Kind as Kind_, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import * as Type from 'lib/Haskell/Type';
interface Show<F extends Show.Kind = Show.Kind, Ts extends T.Tuple = []> extends T.Object.Required<Show.Minimal<F, Ts>> {
}
declare namespace Show {
    type Kind = Kind_<0>;
    /** show */
    interface Minimal<F extends Show.Kind = Show.Kind, Ts extends T.Tuple = []> {
        show: (_: HKT<F, Ts>) => Type.Data.String;
    }
}
declare type Show0<F extends Kind0> = Show<F>;
declare type Show1<F extends Kind1, T0> = Show<F, [T0]>;
declare type Show2<F extends Kind2, T0, T1> = Show<F, [T0, T1]>;
declare let Show: <F extends Show.Kind, Ts extends T.Tuple>(minimal: Show.Minimal<F, Ts>) => Show<F, Ts>;
declare let Show0: <F extends Kind0>(template: Show.Minimal<F>) => Show0<F>;
declare let Show1: <F extends Kind1, T0>(template: Show.Minimal<F, [T0]>) => Show1<F, T0>;
declare let Show2: <F extends Kind2, T0, T1>(template: Show.Minimal<F, [T0, T1]>) => Show2<F, T0, T1>;
export { Show, Show0, Show1, Show2 };
