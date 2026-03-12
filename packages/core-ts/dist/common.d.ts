import * as T from 'lib/type';
declare let $placeholder: <T>(_?: any) => T;
declare let $create: <T>(_: T) => T;
declare let $create_: <T>() => <U extends T>(_: U) => U;
declare let $applyL: <T = void>(t?: T) => <U>(f: (t: T) => U) => U;
declare let $applyR: <A, B>(f: (a: A) => B) => (a: A) => <C>(g: (b: B) => C) => C;
interface $X<A> {
    (x: $X<A>): A;
}
declare let $define: <T>(f: ($define: () => T) => T) => T;
declare let $call: <TThis, TMethod extends T.Fn>(thisArg: TThis, method: (thisArg: TThis) => TMethod) => TMethod;
/**
 * Downcasting means the typecasting of a parent object to a child object. Downcasting cannot be implicit.
 */
declare let $downcast: <T, U extends T>(_: T) => U;
/**
 * Upcasting is the typecasting of a child object to a parent object. Upcasting can be done implicitly
 */
declare let $upcast: <U, T extends U>(_: T) => U;
declare let $cast: <T, U extends T>(_: T) => U;
declare let $pick: <TJson, TKey extends keyof TJson>(json: TJson, ...keys: TKey[]) => {
    [K in TKey]: TJson[K];
};
declare let $tryCatch: <A, B, C, D = any>(onTry: () => [value: A][0], onSucceed: (value: A) => B, onFail: (err: D) => C) => B | C;
export { $placeholder, $create, $create_, $applyL, $applyR, $X, $define, $call, $cast, $upcast, $downcast, $pick, $tryCatch, };
