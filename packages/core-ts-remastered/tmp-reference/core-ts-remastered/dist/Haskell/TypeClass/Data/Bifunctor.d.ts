import { Kind2, Kind as Kind_, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
/** bimap & lmap & first & rmap & second */
interface Bifunctor<F extends Bifunctor.Kind, Ts extends T.Tuple> extends T.Object.Required<Bifunctor.Minimal<F, Ts>> {
    lmap: <A, B>(_: (_: A) => B) => <C>(_: HKT<F, [A, C, ...Ts]>) => HKT<F, [B, C, ...Ts]>;
    first: this['lmap'];
    rmap: <B, C>(_: (_: B) => C) => <A>(_: HKT<F, [A, B, ...Ts]>) => HKT<F, [A, C, ...Ts]>;
    second: this['rmap'];
}
declare namespace Bifunctor {
    type Kind = Kind_<2>;
    /** bimap */
    interface Minimal<F extends Bifunctor.Kind, Ts extends T.Tuple> {
        bimap: <A, B>(_: (_: A) => B) => <C, D>(_: (_: C) => D) => (_: HKT<F, [A, C, ...Ts]>) => HKT<F, [B, D, ...Ts]>;
    }
}
declare type Bifunctor2<F extends Kind2, T0 = never, T1 = never> = Bifunctor<F, [T0, T1]>;
declare let Bifunctor: <F extends keyof import("lib/Haskell/TypeClass/HKT").Kind2ToHKT2<any, any> | keyof import("lib/Haskell/TypeClass/HKT").Kind3ToHKT3<any, any, any>, Ts extends any[]>(minimal: Bifunctor.Minimal<F, Ts>) => Bifunctor<F, Ts>;
declare let Bifunctor2: <F extends Kind2, T0 = never, T1 = never>(minimal: Bifunctor.Minimal<F, [T0, T1]>) => Bifunctor2<F, T0, T1>;
export { Bifunctor, Bifunctor2 };
