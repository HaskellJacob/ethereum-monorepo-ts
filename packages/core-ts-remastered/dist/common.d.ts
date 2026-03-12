import * as T from 'lib/type';
declare let placeholder: <T>(_?: any) => T;
declare let create: <T>(_: T) => T;
declare let create_: <T>() => <U extends T>(_: U) => U;
declare let applyL: <T = void>(t?: T) => <U>(f: (t: T) => U) => U;
declare let applyR: <A, B>(f: (a: A) => B) => (a: A) => <C>(g: (b: B) => C) => C;
declare let define: <T>(f: (define: () => T) => T) => T;
declare let memoize: <T>(f: (self: () => T) => T) => T;
declare let call: <TThis, TMethod extends T.Function>(thisArg: TThis, method: (thisArg: TThis) => TMethod) => TMethod;
/**
 * Downcasting means the typecasting of a parent object to a child object. Downcasting cannot be implicit.
 */
declare let downcast: <T, U extends T>(_: T) => U;
/**
 * Upcasting is the typecasting of a child object to a parent object. Upcasting can be done implicitly
 */
declare let upcast: <U, T extends U>(_: T) => U;
declare let cast: <T, U extends T>(_: T) => U;
declare let swap: <T>() => <TValues extends {
    [K in string]: T;
}>(values: TValues) => TValues;
declare let pick: <TJson, TKey extends keyof TJson>(json: TJson, ...keys: TKey[]) => {
    [K in TKey]: TJson[K];
};
declare let tryCatch: <A, B, C, D = any>(onTry: () => [value: A][0], onSucceed: (value: A) => B, onFail: (err: D) => C) => B | C;
declare let memoizeEffect: <TFunction extends (...args: T.Any[]) => void>(fn: TFunction) => TFunction;
declare let initializeProperties: <T extends {}, U extends T, K extends (keyof T)[]>(a: T, b: U, ...k: K) => void;
declare let extend: <T>() => <U extends T>(_: U) => U;
interface ClassES6<T> {
    new (...args: T.Any[]): T;
    prototype: T;
}
export { placeholder, create, create_, applyL, applyR, define, memoize, call, cast, upcast, downcast, pick, tryCatch, swap, memoizeEffect, initializeProperties, extend, ClassES6, };
