declare let create: <T>(_: T) => T;
declare let create_: <T>() => <U extends T>(_: U) => U;
declare let Number: <T extends number>(_: T) => T;
declare let String: <T extends string>(_: T) => T;
declare let Bool: <T extends boolean>(_: T) => T;
declare let Tuple: <T extends any[]>(..._: T) => T;
declare let placeholder: <T>(_?: any) => T;
declare let apply: <T = void>(t?: T) => <U>(f: (t: T) => U) => U;
declare let apply_: <A, B>(f: (a: A) => B) => (a: A) => <C>(g: (b: B) => C) => C;
interface X<A> {
    (x: X<A>): A;
}
declare let define: <T>(f: (define: () => T) => T) => T;
declare let swap: <T>() => <TValues extends {
    [K in string]: T;
}>(values: TValues) => TValues;
declare let pick: <TJson, TKey extends keyof TJson>(json: TJson, ...keys: TKey[]) => {
    [K in TKey]: TJson[K];
};
declare let tryCatch: <A, B, C, D = any>(onTry: () => [value: A][0], onSucceed: (value: A) => B, onFail: (err: D) => C) => B | C;
export { create, create_, Number, String, Bool, Tuple, placeholder, apply, apply_, X, define, swap, pick, tryCatch, };
