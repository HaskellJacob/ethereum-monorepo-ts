import * as T from 'lib/type';
import { Function } from '@jacob-haskell-curry/core/Function';
declare namespace Y {
    interface X<T> {
        (x: X<T>): T;
    }
    interface X_<A> {
        (x: X_<A>, i: T.Int): A;
    }
    interface Gen<XX extends Gen.XX = Gen.XX> {
        (xx: XX): XX;
    }
    namespace Gen {
        interface XX {
            (...args: T.Any[]): T.Any;
        }
    }
    interface Thunk<T> {
        evaluate: () => T;
    }
    namespace Thunk {
        type Maybe<T> = T | Thunk<T>;
    }
    interface Step<XX extends Gen.XX> {
        (...y: Function.Args<XX>): Thunk.Maybe<Function.Ret<XX>>;
    }
    interface Gen_tailrec<XX extends Gen.XX = Gen.XX> {
        (xx: Step<XX>): Step<XX>;
    }
    interface Gen_cps<XX extends Gen.XX = Gen.XX> extends Gen_tailrec<XX> {
    }
    interface Cont<T> {
        (acc: T): [acc: Thunk.Maybe<T>][0];
    }
}
interface Y {
    <XX extends Y.Gen.XX>(Gen: Y.Gen<XX>): XX;
    basic: <XX extends Y.Gen.XX>(Gen: Y.Gen<XX>) => XX;
    _: <XX extends Y.Gen.XX>(gen: (xx: XX, i: T.Int) => XX) => XX;
    trampoline: <XX extends Y.Gen.XX>(Gen: Y.Gen_tailrec<XX>) => XX;
    cont: <TAcc>(acc: TAcc) => Function.Ret<Y.Cont<TAcc>>;
    Gen: (<Y extends T.Any[], XXY>(f: (xx: (...y: Y) => XXY, y: Y) => XXY) => Y.Gen<(...y: Y) => XXY>);
    Gen_tailrec: (<Y extends T.Any[], XXY>(f: (xx: Y.Step<(...y: Y) => XXY>, y: Y) => Y.Thunk.Maybe<XXY>) => Y.Gen_tailrec<(...y: Y) => XXY>);
    Gen_cps: (<Y extends T.Any[], XXY>(f: (xx: Y.Step<(...y: Y) => XXY>, y: Y) => Y.Thunk.Maybe<XXY>) => Y.Gen_cps<(...y: Y) => XXY>);
}
declare let Y: Y;
export { Y };
export default Y;
