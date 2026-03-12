import * as $ from 'lib/$0';
import * as T from 'lib/type';
interface ThunkInternalKeys {
    readonly thunk: unique symbol;
    readonly value: unique symbol;
    readonly shouldSkip: unique symbol;
}
declare const ThunkInternalKeys: ThunkInternalKeys;
declare let _: ThunkInternalKeys;
declare namespace Thunk {
    type Maybe<T0> = Thunk<T0> | T0;
    interface Cont<T0> {
        (acc: T0): Thunk.Maybe<T0>;
    }
}
declare class Thunk<T0> {
    [_.thunk]: () => Thunk.Maybe<T0>;
    [_.value]: T0;
    [_.shouldSkip]: T.Bool;
    constructor(thunk: () => Thunk.Maybe<T0>, value: T0, opts?: {
        noop: T.Bool;
    });
    transplant: (next: Thunk<T0>) => void;
    value: () => T0;
    begin: () => Thunk.Maybe<T0>;
    evaluate: () => Thunk.Maybe<T0>;
    evaluateAll: (resolve: (_: T0) => void, reject: (_: T.Any) => void, onNext: (next: () => void, value: T0, reject: (_: T.Any) => void) => void, onResolve: (resolve: () => void, value: T0, reject: (_: T.Any) => void) => void) => void;
    next: () => Thunk.Maybe<T0>;
    end: (resolve: (_: T0) => void, reject: (_: T.Any) => void, onNext: (next: () => void, value: T0, reject: (_: T.Any) => void) => void, onResolve: (resolve: () => void, value: T0, reject: (_: T.Any) => void) => void) => void;
    static Y: <XX extends (...y: T.Any[]) => Thunk<T.Any>>(Gen: $.Y.Gen<XX>) => XX;
    static cont: <TAcc>(acc: TAcc) => T.Function.Ret<Thunk.Cont<TAcc>>;
}
export { Thunk as Thunk_ };
export default Thunk;
