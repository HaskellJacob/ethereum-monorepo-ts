import * as T from 'lib/type';
interface X<T> {
    (x: X<T>): T;
}
interface X_<A> {
    (x: X_<A>, i: T.Int): A;
}
interface Gen<XX extends (...y: any[]) => any = (...y: any[]) => any> {
    (xx: XX): XX;
}
declare class Thunk<T> {
    f: () => T;
    constructor(f: () => T);
    evaluate(): T;
}
type Step<XX extends (...y: any[]) => any> = (...y: Parameters<XX>) => Step.State<XX>;
declare namespace Step {
    type State<XX extends (...y: any[]) => any> = ReturnType<XX> | Thunk<ReturnType<XX>>;
}
interface Gen_tailrec<XX extends (...y: any[]) => any = (...y: any[]) => any> {
    (xx: Step<XX>): Step<XX>;
}
interface Gen_cps<XX extends (...y: any[]) => any = (...y: any[]) => any> extends Gen_tailrec<XX> {
}
interface Gen_cps_memoizable<XX extends (cached?: (k: any, v?: any) => [exists: boolean, v: any], ...y: any[]) => any = (cached?: (k: any, v?: any) => [exists: boolean, v: any], ...y: any[]) => any> extends Gen_cps<XX> {
}
interface Cont<T> {
    (acc: T): [acc: T | Thunk<T>][0];
}
declare let cont: <TAcc>(acc: TAcc) => T.Function.Ret<Cont<TAcc>>;
declare let Y: <XX extends (...y: any[]) => any>(Gen: Gen<XX>) => XX;
declare let Y_: <TFn extends T.Function>(gen: (f: TFn, i: T.Int) => TFn) => TFn;
declare let Y_memoized: <XX extends (...y: any[]) => any>(Gen: Gen<XX>) => XX;
declare let Gen_: <Y extends any[], XXY>(f: (xx: (...y: Y) => XXY, y: Y) => XXY) => Gen<(...y: Y) => XXY>;
declare let Gen_tailrec_: <Y extends any[], XXY>(f: (xx: Step<(...y: Y) => XXY>, y: Y) => XXY | Thunk<XXY>) => Gen_tailrec<(...y: Y) => XXY>;
declare let Gen_cps_: <Y extends any[], XXY>(f: (xx: Step<(...y: Y) => XXY>, y: Y) => XXY | Thunk<XXY>) => Gen_cps<(...y: Y) => XXY>;
declare let Gen: {
    memoize: <TGen extends Gen<(...y: any[]) => any>>(Gen: TGen) => TGen;
    memoize_cps: <TGen_1 extends Gen_cps_memoizable<(cached?: (k: any, v?: any) => [exists: boolean, v: any], ...y: any[]) => any>>(Gen: TGen_1) => TGen_1;
    Sum: Gen<(n: number) => number>;
    Sum_tailrec: Gen_tailrec<(n: number, acc?: number) => number>;
    Sum_cps: Gen_cps<(n: number, cont?: Cont<number>) => number>;
    Fib: Gen<(n: number) => number>;
    Fib_cps: Gen_cps<(n: number, cont?: Cont<number>) => number>;
};
declare let Y_trampoline: <XX extends (...y: any[]) => any>(Gen: Gen_tailrec<XX>) => XX;
export { X, X_, Gen, Gen_tailrec, Gen_cps, Gen_cps_memoizable, Step, Cont, cont, Y, Y_, Y_memoized, Y_trampoline, Gen_, Gen_cps_, Gen_tailrec_, };
