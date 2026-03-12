import { Kind1, Kind2, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import { Functor } from 'lib/Haskell/TypeClass/Data/Functor';
/** apply(<*>) & liftA2 & applyFst(<*) & applySnd(*>) */
interface Apply<F extends Apply.Kind, Ts extends T.Tuple> extends T.Object.Required<Apply.Minimal<F, Ts>>, Functor<F, Ts> {
    ['<*>']: this['apply'];
    applyFst: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: HKT<F, [B, ...Ts]>) => HKT<F, [A, ...Ts]>;
    applySnd: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: HKT<F, [B, ...Ts]>) => HKT<F, [B, ...Ts]>;
}
declare namespace Apply {
    type Kind = Functor.Kind;
    /** (apply(<*>) | liftA2) */
    interface Minimal<F extends Apply.Kind, Ts extends T.Tuple> extends Functor.Minimal<F, Ts> {
        apply?: <A, B>(_: HKT<F, [(_: A) => B, ...Ts]>) => (_: HKT<F, [A, ...Ts]>) => HKT<F, [B, ...Ts]>;
        liftA2?: <A, B, C>(_: (_: A) => (_: B) => C) => (_: HKT<F, [A, ...Ts]>) => (_: HKT<F, [B, ...Ts]>) => HKT<F, [C, ...Ts]>;
    }
}
declare type Apply1<F extends Kind1, T0 = never> = Apply<F, [T0]>;
declare type Apply2<F extends Kind2, T0, T1 = never> = Apply<F, [T0, T1]>;
declare let Apply: <F extends Apply.Kind, Ts extends T.Tuple>(minimal: Apply.Minimal<F, Ts>) => Apply<F, Ts>;
declare let Apply1: <F extends Kind1, T0 = never>(minimal: Apply.Minimal<F, [T0]>) => Apply1<F, T0>;
declare let Apply2: <F extends Kind2, T0, T1 = never>(minimal: Apply.Minimal<F, [T0, T1]>) => Apply2<F, T0, T1>;
export { Apply, Apply1, Apply2 };
