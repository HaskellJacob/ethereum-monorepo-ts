import { Kind1, Kind2, Kind as Kind_, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
/** fmap(<$>) & lfmap(<$) & rfmap($>) & ffmap(<&>) */
interface Functor<F extends Functor.Kind, Ts extends T.Tuple> extends T.Object.Required<Functor.Minimal<F, Ts>> {
    ['(<$>)']: this['fmap'];
    lfmap: <A>(_: A) => <B>(_: HKT<F, [B, ...Ts]>) => HKT<F, [A, ...Ts]>;
    rfmap: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: B) => HKT<F, [B, ...Ts]>;
    ffmap: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: (_: A) => B) => HKT<F, [B, ...Ts]>;
}
declare namespace Functor {
    type Kind = Kind_<1>;
    /** fmap(<$>) */
    interface Minimal<F extends Functor.Kind, Ts extends T.Tuple> {
        fmap: <A, B>(_: (_: A) => B) => (_: HKT<F, [A, ...Ts]>) => HKT<F, [B, ...Ts]>;
    }
}
declare type Functor1<F extends Kind1, T0 = never> = Functor<F, [T0]>;
declare type Functor2<F extends Kind2, T0, T1 = never> = Functor<F, [T0, T1]>;
declare let Functor: <F extends Functor.Kind, Ts extends T.Tuple>(minimal: Functor.Minimal<F, Ts>) => Functor<F, Ts>;
declare let Functor1: <F extends Kind1, T0 = never>(minimal: Functor.Minimal<F, [T0]>) => Functor1<F, T0>;
declare let Functor2: <F extends Kind2, T0, T1 = never>(minimal: Functor.Minimal<F, [T0, T1]>) => Functor2<F, T0, T1>;
export { Functor, Functor1, Functor2 };
