import { Promise } from 'lib/Primitive/Promise/Promise';
import { Any } from 'lib/Type/Any';
interface PromiseAlias<TResolved = any, TRejected = any> extends Promise<TResolved, TRejected> {
}
declare class PromiseAlias<TResolved = any, TRejected = any> {
    constructor(callback?: Promise.Callback<TResolved, TRejected>);
    static resolve: <TResolved_1 = void, TRejected_1 = never>(promiseLike?: Promise.Like<TResolved_1, TRejected_1> | undefined) => Promise<TResolved_1, TRejected_1>;
    static reject: <TRejected>(reason: TRejected) => PromiseAlias<never, TRejected>;
    static await: (ms: number) => Promise<void, never>;
    static all: <TPromises extends Promise<any, any>[]>(...promises: TPromises) => Promise<{ [K in keyof TPromises]: Promise.Resolved<TPromises[K]>; }, { [K_1 in keyof TPromises]: Promise.Rejected<TPromises[K_1]>; }[number]>;
}
declare namespace PromiseAlias {
    interface Capability<TResolved = Any, TRejected = Any> extends Promise.Capability<TResolved, TRejected> {
    }
    class Capability<TResolved = Any, TRejected = Any> {
        constructor();
    }
}
export { PromiseAlias as Promise };
