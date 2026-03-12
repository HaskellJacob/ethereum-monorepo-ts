import { Class as ClassConstructor } from 'lib/Common/Class';
import * as T from 'lib/Type';
interface PromiseSymbols {
    readonly Promise: unique symbol;
    readonly TResolved: unique symbol;
    readonly TRejected: unique symbol;
    readonly resolveReactions: unique symbol;
    readonly rejectReactions: unique symbol;
    readonly status: unique symbol;
    readonly value: unique symbol;
    readonly reason: unique symbol;
}
declare const PromiseSymbols: PromiseSymbols;
declare namespace Promise {
    interface Class<TResolved = T.Any, TRejected = T.Any> {
        [PromiseSymbols.Promise]: true;
        [PromiseSymbols.TResolved]: TResolved;
        [PromiseSymbols.TRejected]: TRejected;
    }
    namespace Class {
        type Able<TResolved, TRejected = never> = Promise.Class<TResolved, TRejected> | TResolved;
    }
    interface Template<TResolved, TRejected, TPromise extends Promise.Class<TResolved, TRejected>> extends Promise.Class<TResolved, TRejected> {
        then: (<T0Resolved = TResolved, T0Rejected = never, T1Resolved = never, T1Rejected = TRejected>(this: TPromise, onResolve?: (value: TResolved) => Promise.Class.Able<T0Resolved, T0Rejected>, onReject?: (reason: TRejected) => Promise.Class.Able<T1Resolved, T1Rejected>) => Promise.Class<T0Resolved | T1Resolved, T0Rejected | T1Rejected>);
        catch: (<T1Resolved = TResolved, T1Rejected = TRejected>(this: TPromise, onReject?: (reason: TRejected) => Promise.Class.Able<T1Resolved, T1Rejected>) => Promise.Class<T1Resolved, T1Rejected>);
    }
    type TResolved<TPromise> = TPromise extends Promise<infer TResolved, T.Any> ? TResolved : never;
    type TRejected<TPromise> = TPromise extends Promise<T.Any, infer TRejected> ? TRejected : never;
    type Able<TResolved = T.Any, TRejected = T.Any> = Promise<TResolved, TRejected> | TResolved;
    namespace Able {
        type TResolved<TPromiseAble> = TPromiseAble extends Promise.Able<infer TResolved, T.Any> ? TResolved : never;
        type TRejected<TPromiseAble> = ({
            0: never;
            1: Promise.TRejected<TPromiseAble>;
        }[T.Any.Extend<TPromiseAble, Promise>]);
    }
    interface Constructor {
        <TResolved = T.Any, TRejected = T.Any>(): ClassConstructor<Promise<TResolved, TRejected>, [
            executor?: Promise.Executor<TResolved, TRejected>
        ]>;
    }
    interface Static {
        isCanonical: (target: T.Any) => target is Promise;
        resolve: <TResolved = void, TRejected = never>(value?: Promise.Able<TResolved, TRejected>) => Promise<TResolved, TRejected>;
        reject: <TRejected>(reason: TRejected) => Promise<never, TRejected>;
        await: (ms: T.Int) => Promise<void, never>;
        all: (<TPromiseAbles extends Promise.Able[]>(...promiseAbles: TPromiseAbles) => Promise<{
            [K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>;
        }, {
            [K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>;
        }[number]>);
        race: (<TPromiseAbles extends Promise.Able[]>(...promiseAbles: TPromiseAbles) => Promise<{
            [K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>;
        }[number], {
            [K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>;
        }[number]>);
        any: (<TPromiseAbles extends Promise.Able[]>(...promiseAbles: TPromiseAbles) => Promise<{
            [K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>;
        }[number], {
            [K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>;
        }>);
    }
    interface Resolve<TResolved, TRejected> {
        (value: Promise.Able<TResolved, TRejected>): void;
    }
    interface Reject<TRejected> {
        (reason: TRejected): void;
    }
    interface Executor<TResolved, TRejected> {
        (resolve: Promise.Resolve<TResolved, TRejected>, reject: Promise.Reject<TRejected>): void;
    }
    type Status = 'pending' | 'resolved' | 'rejected';
}
interface Promise<TResolved = T.Any, TRejected = T.Any> extends Promise.Template<TResolved, TRejected, Promise<TResolved, TRejected>> {
    [PromiseSymbols.resolveReactions]: T.Function<[value: TResolved], void>[];
    [PromiseSymbols.rejectReactions]: T.Function<[reason: TRejected], void>[];
    [PromiseSymbols.status]: Promise.Status;
    [PromiseSymbols.value]: TResolved;
    [PromiseSymbols.reason]: TRejected;
    resolve: Promise.Resolve<TResolved, TRejected>;
    reject: Promise.Reject<TRejected>;
    then: (<T0Resolved = TResolved, T0Rejected = never, T1Resolved = never, T1Rejected = TRejected>(this: Promise<TResolved, TRejected>, onResolve?: (value: TResolved) => Promise.Able<T0Resolved, T0Rejected>, onReject?: (reason: TRejected) => Promise.Able<T1Resolved, T1Rejected>) => Promise<T0Resolved | T1Resolved, T0Rejected | T1Rejected>);
    catch: (<T1Resolved = TResolved, T1Rejected = TRejected>(this: Promise<TResolved, TRejected>, onReject?: (reason: TRejected) => Promise.Able<T1Resolved, T1Rejected>) => Promise<T1Resolved, T1Rejected>);
}
declare let Promise: Promise.Constructor & Promise.Static;
export { Promise as ReferencePromise, PromiseSymbols as ReferencePromiseSymbols };
