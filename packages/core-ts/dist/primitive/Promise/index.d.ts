export * from 'lib/primitive/Promise/impl';
import { $Promise } from 'lib/primitive/Promise/impl';
import * as T from 'lib/type';
interface $PromiseES6<T0 = T.Any, T1 = T.Any> extends $Promise<T0, T1> {
}
declare class $PromiseES6<T0, T1> {
    constructor(executor?: $Promise.Executor<T0, T1>);
    static is: (target: T.Any) => target is $Promise;
    static resolve: <T0 = void, T1 = never>(value?: $Promise.Maybe<T0, T1>) => $Promise<T0, T1>;
    static reject: <T1>(reason: T1) => $Promise<never, T1>;
    static await: (ms: T.Int) => $Promise<void, never>;
    static all: (<TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => $Promise<{
        [K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>;
    }, {
        [K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>;
    }[T.Int]>);
    static race: (<TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => $Promise<{
        [K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>;
    }[T.Int], {
        [K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>;
    }[T.Int]>);
    static any: (<TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => $Promise<{
        [K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>;
    }[T.Int], {
        [K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>;
    }>);
}
export { $PromiseES6, $PromiseES6 as Promise };
