import { T } from 'lib';
declare type KeyPaths<TState> = T.Tuple.Paths<TState>;
declare type Value<TState, TKeyPath> = (TKeyPath extends T.Key[] ? T.Object.Value<TState, TKeyPath> : never);
interface Subscriber<T> {
    (value: T): void;
}
interface Unsubscriber {
    (): void;
}
interface Updater<T> {
    (value: T): [newValue: T][0];
}
interface ValueDiff<T> {
    keyPath: T.Key[];
    oldValue: T;
    newValue?: T;
}
declare namespace ValueDiff {
    interface Recorder<T> {
        (diff: ValueDiff<T>): void;
    }
}
interface SubscriptableStore<TState> {
    subscribe: (subscriber: Subscriber<TState>) => Unsubscriber;
}
interface ReadableStore<TState> extends SubscriptableStore<TState> {
    get: () => TState;
}
interface WritableStore<TState> extends ReadableStore<TState> {
    set: (value: TState) => T.Bool;
    update: (updater: Updater<TState>) => T.Bool;
}
interface DeepReadableStore<TState> extends SubscriptableStore<TState> {
    get: <TKeyPath extends KeyPaths<TState>>(keyPath: TKeyPath) => Value<TState, TKeyPath>;
}
declare type Mutation<TState, Depth extends T.Int = 10> = (Depth extends 0 ? never : {
    (contract: Mutation.Contract<TState, Depth>): void;
});
declare namespace Mutation {
    interface Contract<TState, Depth extends T.Int> {
        get: <TKeyPath extends KeyPaths<TState>>(keyPath: TKeyPath) => [subState: Value<TState, TKeyPath>][0];
        set: <TKeyPath extends KeyPaths<TState>>(keyPath: TKeyPath, value: Value<TState, TKeyPath>) => [state: TState][0];
        update: <TKeyPath extends KeyPaths<TState>>(keyPath: TKeyPath, updater: Updater<Value<TState, TKeyPath>>) => [state: TState][0];
        remove: <TKeyPath extends KeyPaths<TState>>(keyPath: TKeyPath) => [state: TState][0];
        apply: <TKeyPath extends KeyPaths<TState>, TInnerMutation extends Mutation<Value<TState, TKeyPath>, T.Int.Prev[Depth]>>(keyPath: TKeyPath, innerMutation: TInnerMutation) => [state: TState][0];
    }
}
interface Transaction<TState, TPayload> {
    (payload: TPayload): Mutation<TState, T.Int>;
}
interface TinyxStore<TState> extends DeepReadableStore<TState> {
    commit: (<TKeyPath extends KeyPaths<TState>, TPayload>(keyPath: TKeyPath, transaction: Transaction<Value<TState, TKeyPath>, TPayload>, payload: TPayload) => [
        diffs: ValueDiff<T.Any>[]
    ][0]);
}
declare type Tinyx<TState, Depth extends T.Int = 10> = (Depth extends 0 ? never : TinyxStore<TState>);
declare namespace Tinyx {
    interface Middleware {
        <TState>(store: Tinyx<TState>): Tinyx<TState>;
    }
}
interface Selector<TState, TKeyPath extends KeyPaths<TState> = KeyPaths<TState>> {
    (state: TState): TKeyPath;
}
declare namespace Selector {
    type KeyPath<TSelector extends Selector<T.Any, T.Any>> = T.Fn.Ret<TSelector>;
}
declare let produce: (<TState, Depth extends T.Int>(mutation: Mutation<TState, Depth>, record?: ValueDiff.Recorder<T.Any>, equals?: <TState>(a: TState, b: TState) => T.Bool) => Updater<TState>);
declare let tx: (<TState>(initialState: TState, equals?: <TState>(a: TState, b: TState) => T.Bool) => [
    store: Tinyx<TState>
][0]);
declare let derived: (<T0State, T1State>(store: ReadableStore<T0State>, selector: (state: T0State) => T1State, equals?: (a: T1State, b: T1State) => T.Bool) => DeepReadableStore<T1State>);
declare let select: (<TState, Depth extends T.Int, TSelector extends Selector<TState>>(store: Tinyx<TState, Depth>, selector: TSelector) => [
    derivedStore: Tinyx<Value<TState, Selector.KeyPath<TSelector>>, T.Int.Prev[Depth]>
][0]);
declare let readable: <TState>(store: DeepReadableStore<TState>) => ReadableStore<TState>;
export { Subscriber, Unsubscriber, Updater, ValueDiff, SubscriptableStore, ReadableStore, WritableStore, DeepReadableStore, TinyxStore, Tinyx, Transaction, Mutation, Selector, produce, tx, select, derived, readable, };
