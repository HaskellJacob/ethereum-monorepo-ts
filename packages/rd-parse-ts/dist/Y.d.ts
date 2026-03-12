import { T } from '@packages/core';
interface X<A> {
    (x: X<A>): A;
}
declare let Y: <TFn extends T.Function>(gen: (f: TFn) => TFn) => TFn;
interface X_<A> {
    (x: X_<A>, i: T.Int): A;
}
declare let Y_: <TFn extends T.Function>(gen: (f: TFn, i: T.Int) => TFn) => TFn;
export { Y, X, Y_, X_ };
