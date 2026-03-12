import * as $ from 'lib/$0';
import * as T from 'lib/type';
declare namespace Thunk {
    type Maybe<T0> = T0 | Thunk<T0>;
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
        (acc: T0): Thunk.Maybe<T0>;
    }
    interface Generator<TArgs extends T.Any[], TState, TAcc> {
        (..._: [...TArgs, [state: TState][0]?, [acc: TAcc][0]?, [cont: Thunk.Cont<TAcc>][0]?, [brk: T.Bool][0]?]): Thunk<TAcc>;
    }
}
declare class Thunk<T0> {
    private thunk;
    constructor(thunk: () => Thunk.Maybe<T0>);
    begin(): Thunk.Maybe<T0>;
    evaluate(): Thunk.Maybe<T0>;
    next: () => Thunk.Maybe<T0>;
    evaluateAll(args: {
        resolve: Thunk.Resolve<T0>;
        reject: Thunk.Reject;
        onNext: (next: Thunk.Next, reject: Thunk.Reject) => void;
        onResolve: (resolve: Thunk.Resolve, reject: Thunk.Reject, value: T0) => void;
    }): void;
    end: (args: {
        resolve: Thunk.Resolve<T0>;
        reject: Thunk.Reject;
        onNext: (next: Thunk.Next, reject: Thunk.Reject) => void;
        onResolve: (resolve: Thunk.Resolve, reject: Thunk.Reject, value: T0) => void;
    }) => void;
    static Y: <XX extends (...y: T.Any[]) => Thunk<T.Any>>(Gen: $.Y.Gen<XX>) => XX;
    static Generator: <XX extends (...y: T.Any[]) => Thunk<T.Any>>(Gen: $.Y.Gen<XX>) => XX;
}
export { Thunk };
export default Thunk;
