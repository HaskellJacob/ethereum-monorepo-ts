import {
  Kind0, Kind1, Kind2, 
  Kind as Kind_, HKT
} from 'lib/Haskell/TypeClass/HKT'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import {Semigroupoid} from 'lib/Haskell/TypeClass/Control/Semigroupoid'

interface Category<F extends Category.Kind, Ts extends T.Tuple>
extends
T.Object.Required<Category.Minimal<F, Ts>>,
Semigroupoid<F, Ts> {
  identity: this['id'];
}
declare namespace Category {
  type Kind = Semigroupoid.Kind;
  interface Minimal<F extends Category.Kind, Ts extends T.Tuple>
  extends
  Semigroupoid.Minimal<F, Ts> {
    id: <A>() => HKT<F, [A, A, ...Ts]>;
  }
}
type Category2<F extends Kind2, T0 = never, T1 = never> = Category<F, [T0, T1]>;

let Category = <F extends Category.Kind, Ts extends T.Tuple>(minimal: Category.Minimal<F, Ts>) => U.define<Category<F, Ts>>(Category => ({
  ...Semigroupoid(minimal),
  ...minimal,
  identity: () => Category().id(),
}));
let Category2: <F extends Kind2, T0 = never, T1 = never>(minimal: Category.Minimal<F, [T0, T1]>) => Category2<F, T0, T1>;
Category2 = Category;

export {Category, Category2}