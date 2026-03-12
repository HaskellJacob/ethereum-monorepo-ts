import { ReferencePromise, ReferencePromiseSymbols } from 'lib/Primitive/ReferencePromise/ReferencePromise';
import * as T from 'lib/Type';
interface Promise<TResolved = T.Any, TRejected = T.Any> extends ReferencePromise<TResolved, TRejected> {
}
declare class Promise<TResolved, TRejected> {
    constructor(executor?: ReferencePromise.Executor<TResolved, TRejected>);
    static isCanonical: (target: any) => target is ReferencePromise<any, any>;
    static resolve: <TResolved_1 = void, TRejected_1 = never>(value?: ReferencePromise.Able<TResolved_1, TRejected_1> | undefined) => ReferencePromise<TResolved_1, TRejected_1>;
    static reject: <TRejected_1>(reason: TRejected_1) => ReferencePromise<never, TRejected_1>;
    static await: (ms: number) => ReferencePromise<void, never>;
    static all: <TPromiseAbles extends any[]>(...promiseAbles: TPromiseAbles) => ReferencePromise<{ [K in keyof TPromiseAbles]: ReferencePromise.Able.TResolved<TPromiseAbles[K]>; }, { [K_1 in keyof TPromiseAbles]: ReferencePromise.Able.TRejected<TPromiseAbles[K_1]>; }[number]>;
    static race: <TPromiseAbles extends any[]>(...promiseAbles: TPromiseAbles) => ReferencePromise<{ [K in keyof TPromiseAbles]: ReferencePromise.Able.TResolved<TPromiseAbles[K]>; }[number], { [K_1 in keyof TPromiseAbles]: ReferencePromise.Able.TRejected<TPromiseAbles[K_1]>; }[number]>;
    static any: <TPromiseAbles extends any[]>(...promiseAbles: TPromiseAbles) => ReferencePromise<{ [K in keyof TPromiseAbles]: ReferencePromise.Able.TResolved<TPromiseAbles[K]>; }[number], { [K_1 in keyof TPromiseAbles]: ReferencePromise.Able.TRejected<TPromiseAbles[K_1]>; }>;
}
import * as semaphore from 'lib/Primitive/ReferencePromise/Semaphore';
import * as throttler from 'lib/Primitive/ReferencePromise/Throttler';
declare namespace Promise {
    export import Semaphore = semaphore.Semaphore;
    export import Throttler = throttler.Throttler;
}
export { Promise, Promise as ReferencePromise, ReferencePromiseSymbols, };
