import { Kind2, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import { Category } from 'lib/Haskell/TypeClass/Control/Category';
import * as Type from 'lib/Haskell/Type';
/** arr & first & product(***)) & second & fanout(&&&) */
interface Arrow<F extends Arrow.Kind, Ts extends T.Tuple> extends T.Object.Required<Arrow.Minimal<F, Ts>>, Category<F, Ts> {
    liftArrow: this['arr'];
    second: <C>() => <A, B>(_: HKT<F, [A, B, ...Ts]>) => HKT<F, [Type.Data.Tuple<C, A>, Type.Data.Tuple<C, B>, ...Ts]>;
    ['(***)']: this['product'];
    fanout: <A, B>(_: HKT<F, [A, B, ...Ts]>) => <C>(_: HKT<F, [A, C, ...Ts]>) => HKT<F, [A, Type.Data.Tuple<B, C>, ...Ts]>;
    ['(&&&)']: this['fanout'];
}
declare namespace Arrow {
    type Kind = Category.Kind;
    /** arr & (first | product(***)) */
    interface Minimal<F extends Arrow.Kind, Ts extends T.Tuple> extends Category.Minimal<F, Ts> {
        arr: <A, B>(_: (_: A) => B) => HKT<F, [A, B, ...Ts]>;
        first?: <C>() => <A, B>(_: HKT<F, [A, B, ...Ts]>) => HKT<F, [Type.Data.Tuple<A, C>, Type.Data.Tuple<B, C>, ...Ts]>;
        product?: <A, B>(_: HKT<F, [A, B, ...Ts]>) => <C, D>(_: HKT<F, [C, D, ...Ts]>) => HKT<F, [Type.Data.Tuple<A, C>, Type.Data.Tuple<B, D>, ...Ts]>;
    }
}
declare type Arrow2<F extends Kind2, T0 = never, T1 = never> = Arrow<F, [T0, T1]>;
declare let Arrow: <F extends keyof import("lib/Haskell/TypeClass/HKT").Kind2ToHKT2<any, any> | keyof import("lib/Haskell/TypeClass/HKT").Kind3ToHKT3<any, any, any>, Ts extends any[]>(minimal: Arrow.Minimal<F, Ts>) => Arrow<F, Ts>;
declare let Arrow2: <F extends Kind2, T0 = never, T1 = never>(minimal: Arrow.Minimal<F, [T0, T1]>) => Arrow2<F, T0, T1>;
export { Arrow, Arrow2 };
