import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Apply} from 'lib/Haskell/TypeClass/Control/Apply'

/** bind(>>=) & bindFst & bindSnd & sequence(>>) */
interface Bind<F extends Bind.Kind, Ts extends T.Tuple> 
extends
T.Object.Required<Bind.Minimal<F, Ts>>,
Apply<F, Ts> {
  ['(>>=)']: this['bind'];
  bindFst: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: (_: A) => HKT<F, [B, ...Ts]>) => HKT<F, [A, ...Ts]>;
  bindSnd: this['bind'];
  sequence: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: HKT<F, [B, ...Ts]>) => HKT<F, [B, ...Ts]>;
}
declare namespace Bind {
  type Kind = Apply.Kind;
  /** bind(>>=) */
  interface Minimal<F extends Bind.Kind, Ts extends T.Tuple>
  extends 
  Apply.Minimal<F, Ts> {
    bind: <A>(_: HKT<F, [A, ...Ts]>) => <B>(_: (_: A) => HKT<F, [B, ...Ts]>) => HKT<F, [B, ...Ts]>;
  }
}
type Bind1<F extends Kind1, T0 = never> = Bind<F, [T0]>;
type Bind2<F extends Kind2, T0, T1 = never> = Bind<F, [T0, T1]>;

let Bind = <F extends Bind.Kind, Ts extends T.Tuple>(minimal: Bind.Minimal<F, Ts>) => U.define<Bind<F, Ts>>(Bind => ({
  ...Apply(minimal),
  ...minimal,
  '(>>=)': _ => Bind().bind(_),
  bindFst: <A>(fA: HKT<F, [A, ...Ts]>) => <B>(fn: (_: A) => HKT<F, [B, ...Ts]>) => (
    Bind().bind(fA)
    (a => (
      Bind().ffmap(fn(a))
      (() => a)
    ))
  ),
  bindSnd: _0 => Bind().bind(_0),
  sequence: <A>(fA: HKT<F, [A, ...Ts]>) => <B>(fB: HKT<F, [B, ...Ts]>) => (
    Bind().bind(fA)(() => fB)
  ),
}));
let Bind1: <F extends Kind1, T0 = never>(minimal: Bind.Minimal<F, [T0]>) => Bind1<F, T0>;
Bind1 = Bind;
let Bind2: <F extends Kind2, T0, T1 = never>(minimal: Bind.Minimal<F, [T0, T1]>) => Bind2<F, T0, T1>;
Bind2 = Bind;

export {Bind, Bind1, Bind2}