import * as $ from 'lib/$0';
import * as T from 'lib/type';
interface IteratorInternalKeys {
    readonly thunk: unique symbol;
    readonly value: unique symbol;
    readonly shouldSkip: unique symbol;
}
declare const IteratorInternalKeys: IteratorInternalKeys;
declare let _: IteratorInternalKeys;
declare namespace Iterator {
    type Maybe<T0> = Iterator<T0> | T0;
    interface Cont<T0> {
        (acc: T0): Iterator.Maybe<T0>;
    }
}
declare class Iterator<T0> {
    [_.thunk]: () => Iterator.Maybe<T0>;
    [_.value]: T0;
    [_.shouldSkip]: T.Bool;
    constructor(thunk: () => Iterator.Maybe<T0>, value: T0, opts?: {
        noop: T.Bool;
    });
    noop: () => T.Bool;
    transplant: (next: Iterator<T0>) => void;
    value: () => T0;
    begin: () => Iterator.Maybe<T0>;
    evaluate: () => Iterator.Maybe<T0>;
    evaluateAll: (resolve: (_: T0) => void, reject: (_: T.Any) => void, onNext: (next: () => void, value: T0, reject: (_: T.Any) => void) => void, onResolve: (resolve: () => void, value: T0, reject: (_: T.Any) => void) => void) => void;
    next: () => Iterator.Maybe<T0>;
    end: (resolve: (_: T0) => void, reject: (_: T.Any) => void, onNext: (next: () => void, value: T0, reject: (_: T.Any) => void) => void, onResolve: (resolve: () => void, value: T0, reject: (_: T.Any) => void) => void) => void;
    static Y: <XX extends (...y: T.Any[]) => Iterator<T.Any>>(Gen: $.Y.Gen<XX>) => XX;
    static cont: <TAcc>(acc: TAcc) => T.Function.Ret<Iterator.Cont<TAcc>>;
}
export { Iterator };
export default Iterator;
