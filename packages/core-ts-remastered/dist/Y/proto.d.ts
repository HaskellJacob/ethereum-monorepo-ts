import * as T from 'lib/type';
import { Function } from '@jacob-haskell-curry/core/Function';
interface X<T> {
    (x: X<T>): T;
}
interface X_<A> {
    (x: X_<A>, i: T.Int): A;
}
interface Gen<XX extends Gen.Function = Gen.Function> {
    (xx: XX): XX;
}
declare namespace Gen {
    interface Function {
        (...args: T.Any[]): T.Any;
    }
    namespace Function {
        interface Memoize {
            (cached?: (k: T.Any, v?: T.Any) => [exists: T.Bool, v: T.Any], ...y: T.Any[]): T.Any;
        }
    }
}
declare class Thunk<T> {
    f: () => T;
    constructor(f: () => T);
    evaluate(): T;
}
declare namespace Thunk {
    type Maybe<T> = T | Thunk<T>;
}
type Step<XX> = (...y: Function.Args<XX>) => Thunk.Maybe<Function.Ret<XX>>;
interface Gen_tailrec<XX extends Gen.Function = Gen.Function> {
    (xx: Step<XX>): Step<XX>;
}
interface Gen_cps<XX extends Gen.Function = Gen.Function> extends Gen_tailrec<XX> {
}
interface Gen_cps_memoizable<XX extends Gen.Function.Memoize = Gen.Function.Memoize> extends Gen_cps<XX> {
}
interface Cont<T> {
    (acc: T): [acc: Thunk.Maybe<T>][0];
}
declare let cont: <TAcc>(acc: TAcc) => Function.Ret<Cont<TAcc>>;
declare let Y: <XX extends Gen.Function>(Gen: Gen<XX>) => XX;
declare let Y_: <XX extends Gen.Function>(gen: (xx: XX, i: T.Int) => XX) => XX;
declare let Y_memoized: <XX extends Gen.Function>(Gen: Gen<XX>) => XX;
declare let Gen_: <Y extends T.Any[], XXY>(f: (xx: (...y: Y) => XXY, y: Y) => XXY) => Gen<(...y: Y) => XXY>;
declare let Gen_tailrec_: <Y extends T.Any[], XXY>(f: (xx: Step<(...y: Y) => XXY>, y: Y) => Thunk.Maybe<XXY>) => Gen_tailrec<(...y: Y) => XXY>;
declare let Gen_cps_: <Y extends T.Any[], XXY>(f: (xx: Step<(...y: Y) => XXY>, y: Y) => Thunk.Maybe<XXY>) => Gen_cps<(...y: Y) => XXY>;
declare let trampoline: <XX extends Gen.Function>(Gen: Gen_tailrec<XX>) => XX;
declare let Y_trampoline: <XX extends Gen.Function>(Gen: Gen_tailrec<XX>) => XX;
declare let Gen: {
    memoize: <TGen extends Gen<Gen.Function>>(Gen: TGen) => TGen;
    memoize_cps: <TGen_1 extends Gen_cps_memoizable<Gen.Function.Memoize>>(Gen: TGen_1) => TGen_1;
};
export { X, X_, Gen, Gen_tailrec, Gen_cps, Gen_cps_memoizable, Thunk, Step, Cont, cont, Y, Y_, Y_memoized, Y_trampoline, trampoline, Gen_, Gen_cps_, Gen_tailrec_, };
