import * as $ from 'lib/$0';
import * as T from 'lib/type';
declare namespace Iterator {
    type Maybe<T0> = T0 | Iterator<T0>;
    interface Resolve<T0 = void> {
        (value: T0): void;
    }
    interface Reject {
        (reason: T.Any): void;
    }
    interface Next {
        (): void;
    }
    interface Cont<T0> {
        (acc: T0): Iterator.Maybe<T0>;
    }
    interface Generator<TArgs extends T.Any[], TState, TAcc> {
        (..._: [...TArgs, [state: TState][0]?, [acc: TAcc][0]?, [cont: Iterator.Cont<TAcc>][0]?, [brk: T.Bool][0]?]): Iterator<TAcc>;
    }
}
declare class Iterator<T0> {
    private thunk;
    value: T0;
    shouldSkip: T.Bool;
    constructor(thunk: () => Iterator.Maybe<T0>, value: T0);
    skip(): Iterator<T0>;
    transplant(next: Iterator<T0>): void;
    begin(): Iterator.Maybe<T0>;
    evaluate(): Iterator.Maybe<T0>;
    next: () => Iterator.Maybe<T0>;
    evaluateAll(args: {
        resolve: Iterator.Resolve<T0>;
        reject: Iterator.Reject;
        onNext: (next: Iterator.Next, reject: Iterator.Reject, value: T0) => void;
        onResolve: (resolve: Iterator.Resolve, reject: Iterator.Reject, value: T0) => void;
    }): void;
    end: (args: {
        resolve: Iterator.Resolve<T0>;
        reject: Iterator.Reject;
        onNext: (next: Iterator.Next, reject: Iterator.Reject, value: T0) => void;
        onResolve: (resolve: Iterator.Resolve, reject: Iterator.Reject, value: T0) => void;
    }) => void;
    static Y: <XX extends (...y: T.Any[]) => Iterator<T.Any>>(Gen: $.Y.Gen<XX>) => XX;
    static Generator: <XX extends (...y: T.Any[]) => Iterator<T.Any>>(Gen: $.Y.Gen<XX>) => XX;
}
export { Iterator };
export default Iterator;
