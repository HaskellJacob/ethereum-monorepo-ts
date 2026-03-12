import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'

/** compose(.) & rlcompose(<<<) & lrcompose(>>>) */
interface Semigroupoid<F extends Semigroupoid.Kind, Ts extends T.Tuple>
extends
T.Object.Required<Semigroupoid.Minimal<F, Ts>> {
  ['(.)']: this['compose'];
  rlcompose: <B, C>(_: HKT<F, [B, C, ...Ts]>) => <A>(_: HKT<F, [A, B, ...Ts]>) => HKT<F, [A, C, ...Ts]>;
  ['(<<<)']: this['rlcompose'];
  lrcompose: <A, B>(_: HKT<F, [A, B, ...Ts]>) => <C>(_: HKT<F, [B, C, ...Ts]>) => HKT<F, [A, C, ...Ts]>;
  ['(>>>)']: this['lrcompose'];
}
declare namespace Semigroupoid {
  type Kind = Kind_<2>;
  /** compose(.) */
  interface Minimal<F extends Semigroupoid.Kind, Ts extends T.Tuple> {
    compose: <B, C>(_: HKT<F, [B, C, ...Ts]>) => <A>(_: HKT<F, [A, B, ...Ts]>) => HKT<F, [A, C, ...Ts]>;
  }
}
type Semigroupoid2<F extends Kind2, T0 = never, T1 = never> = Semigroupoid<F, [T0, T1]>;

let Semigroupoid = <F extends Semigroupoid.Kind, Ts extends T.Tuple>(minimal: Semigroupoid.Minimal<F, Ts>) => U.define<Semigroupoid<F, Ts>>(Semigroupoid => ({
  ...minimal,
  '(.)': _ => Semigroupoid().compose(_),
  rlcompose: _ => Semigroupoid().compose(_),
  '(<<<)': _ => Semigroupoid().rlcompose(_),
  lrcompose: _0 => _1 => Semigroupoid().rlcompose(_1)(_0),
  '(>>>)': _ => Semigroupoid().lrcompose(_),
}));
let Semigroupoid2: <F extends Kind2, T0 = never, T1 = never>(minimal: Semigroupoid.Minimal<F, [T0, T1]>) => Semigroupoid2<F, T0, T1>;
Semigroupoid2 = Semigroupoid;

export {Semigroupoid, Semigroupoid2}