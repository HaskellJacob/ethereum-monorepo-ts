import { Kind2, HKT } from 'lib/Haskell/TypeClass/HKT';
import * as T from 'lib/Type';
import { Semigroupoid } from 'lib/Haskell/TypeClass/Control/Semigroupoid';
interface Category<F extends Category.Kind, Ts extends T.Tuple> extends T.Object.Required<Category.Minimal<F, Ts>>, Semigroupoid<F, Ts> {
    identity: this['id'];
}
declare namespace Category {
    type Kind = Semigroupoid.Kind;
    interface Minimal<F extends Category.Kind, Ts extends T.Tuple> extends Semigroupoid.Minimal<F, Ts> {
        id: <A>() => HKT<F, [A, A, ...Ts]>;
    }
}
declare type Category2<F extends Kind2, T0 = never, T1 = never> = Category<F, [T0, T1]>;
declare let Category: <F extends keyof import("lib/Haskell/TypeClass/HKT").Kind2ToHKT2<any, any> | keyof import("lib/Haskell/TypeClass/HKT").Kind3ToHKT3<any, any, any>, Ts extends any[]>(minimal: Category.Minimal<F, Ts>) => Category<F, Ts>;
declare let Category2: <F extends Kind2, T0 = never, T1 = never>(minimal: Category.Minimal<F, [T0, T1]>) => Category2<F, T0, T1>;
export { Category, Category2 };
