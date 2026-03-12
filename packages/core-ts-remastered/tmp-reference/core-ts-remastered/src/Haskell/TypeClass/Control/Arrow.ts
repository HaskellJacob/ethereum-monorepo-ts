import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Category} from 'lib/Haskell/TypeClass/Control/Category'
import * as Type from 'lib/Haskell/Type'

/** arr & first & product(***)) & second & fanout(&&&) */
interface Arrow<F extends Arrow.Kind, Ts extends T.Tuple>
extends
T.Object.Required<Arrow.Minimal<F, Ts>>,
Category<F, Ts> {
  liftArrow: this['arr'];
  second: <C>() => <A, B>(_: HKT<F, [A, B, ...Ts]>) => HKT<F, [Type.Data.Tuple<C, A>, Type.Data.Tuple<C, B>, ...Ts]>;
  ['(***)']: this['product'];
  fanout: <A, B>(_: HKT<F, [A, B, ...Ts]>) => <C>(_: HKT<F, [A, C, ...Ts]>) => HKT<F, [A, Type.Data.Tuple<B, C>, ...Ts]>;
  ['(&&&)']: this['fanout'];
}
declare namespace Arrow {
  type Kind = Category.Kind;
  /** arr & (first | product(***)) */
  interface Minimal<F extends Arrow.Kind, Ts extends T.Tuple>
  extends
  Category.Minimal<F, Ts> {
    arr: <A, B>(_: (_: A) => B) => HKT<F, [A, B, ...Ts]>;
    first?: <C>() => <A, B>(_: HKT<F, [A, B, ...Ts]>) => HKT<F, [Type.Data.Tuple<A, C>, Type.Data.Tuple<B, C>, ...Ts]>;
    product?: <A, B>(_: HKT<F, [A, B, ...Ts]>) => <C, D>(_: HKT<F, [C, D, ...Ts]>) => HKT<F, [Type.Data.Tuple<A, C>, Type.Data.Tuple<B, D>, ...Ts]>;
  }
}
type Arrow2<F extends Kind2, T0 = never, T1 = never> = Arrow<F, [T0, T1]>;

let Arrow = <F extends Arrow.Kind, Ts extends T.Tuple>(minimal: Arrow.Minimal<F, Ts>) => U.define<Arrow<F, Ts>>(Arrow => ({
  ...Category(minimal),
  first: <C>() => <A, B>(fAB: HKT<F, [A, B, ...Ts]>) => (
    Arrow()['(***)'](fAB)(Arrow().id<C>())
  ),
  product: <A, B>(fAB: HKT<F, [A, B, ...Ts]>) => <C, D>(fCD: HKT<F, [C, D, ...Ts]>) => (
    U.apply()
    (U.apply_(() => Arrow().first<C>()(fAB)))
    (U.apply_(lhs => Arrow()['(>>>)'](lhs)(Arrow().arr((_: Type.Data.Tuple<B, C>) => _.swap()))))
    (U.apply_(lhs => Arrow()['(>>>)'](lhs)(Arrow().first<B>()(fCD))))
    (U.apply_(lhs => Arrow()['(>>>)'](lhs)(Arrow().arr((_: Type.Data.Tuple<D, B>) => _.swap()))))
    (_ => _)
  ),
  ...minimal,
  liftArrow: _ => Arrow().arr(_),
  second: <C>() => <A, B>(fAB: HKT<F, [A, B, ...Ts]>) => (
    Arrow()['(***)'](Arrow().id<C>())(fAB)
  ),
  '(***)': _ => Arrow().product(_),
  fanout: <A, B>(fAB: HKT<F, [A, B, ...Ts]>) => <C>(fAC: HKT<F, [A, C, ...Ts]>) => (
    U.apply(Arrow().arr((_: A) => new (Type.Data.Tuple<A, A>())(_, _)))
    (U.apply_(lhs => Arrow()['(>>>)'](lhs)(Arrow()['(***)'](fAB)(fAC))))
    (_ => _)
  ),
  '(&&&)': _ => Arrow().fanout(_),
}));
let Arrow2: <F extends Kind2, T0 = never, T1 = never>(minimal: Arrow.Minimal<F, [T0, T1]>) => Arrow2<F, T0, T1>;
Arrow2 = Arrow;

export {Arrow, Arrow2}