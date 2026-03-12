import { Class as ClassAlias } from 'lib/Common/Class';
import * as T from 'lib/Type';
declare const SymbolPromise: unique symbol;
declare const SymbolTResolved: unique symbol;
declare const SymbolTRejected: unique symbol;
declare namespace Promise {
    interface Class<TResolved, TRejected = any> {
        [SymbolPromise]: true;
        [SymbolTResolved]: TResolved;
        [SymbolTRejected]: TRejected;
    }
    namespace Class {
        type Like<TResolved, TRejected = T.Any> = Promise.Class<TResolved, TRejected> | TResolved;
    }
    interface Template<TResolved, TRejected, TPromise extends Promise.Class<TResolved, TRejected>> extends Promise.Class<TResolved, TRejected> {
        state: State;
        value: TResolved;
        reason: TRejected;
        then: (<T0Resolved, T1Resolved = never, T0Rejected = never, T1Rejected = never>(this: TPromise, onResolve: (value: TResolved) => Promise.Class.Like<T0Resolved, T0Rejected>, onReject?: (reason: TRejected) => Promise.Class.Like<T1Resolved, T1Rejected>) => Promise.Class<T0Resolved | T1Resolved, (typeof onReject extends undefined ? TRejected : T1Rejected) | T0Rejected>);
        catch: <T0Resolved, T0Rejected = never>(this: TPromise, onReject: (reason: TRejected) => Promise.Class.Like<T0Resolved, T0Rejected>) => Promise.Class<TResolved | T0Resolved, T0Rejected>;
    }
    type Resolved<TPromise> = TPromise extends Promise<infer TResolved, any> ? TResolved : never;
    type Rejected<TPromise> = TPromise extends Promise<any, infer TRejected> ? TRejected : never;
    type Like<TResolved, TRejected = T.Any> = Promise<TResolved, TRejected> | TResolved;
    namespace Like {
        type Resolved<TPromiseLike> = (TPromiseLike extends any ? ({
            0: TPromiseLike;
            1: Promise.Resolved<TPromiseLike>;
        }[T.Any.Extend<TPromiseLike, Promise>]) : never);
        type Rejected<TPromise> = TPromise extends Promise<any, infer TRejected> ? TRejected : never;
    }
    interface Constructor {
        <TResolved = unknown, TRejected = T.Any>(): ClassAlias<Promise<TResolved, TRejected>, [callback?: Promise.Callback<TResolved, TRejected>]>;
        isCanonical: (value: any) => value is Promise;
        Capability: <TResolved = any, TRejected = any>() => ClassAlias<Capability<TResolved, TRejected>, []>;
        resolve: <TResolved = void, TRejected = never>(promiseLike?: Promise.Like<TResolved, TRejected>) => Promise<TResolved, TRejected>;
        reject: <TRejected>(reason: TRejected) => Promise<never, TRejected>;
        await: (ms: number) => Promise<void, never>;
        all: (<TPromises extends Promise[]>(...promises: TPromises) => Promise<{
            [K in keyof TPromises]: Promise.Resolved<TPromises[K]>;
        }, {
            [K in keyof TPromises]: Promise.Rejected<TPromises[K]>;
        }[number]>);
    }
    interface Resolve<TResolved, TRejected> {
        (value: Promise.Like<TResolved, TRejected>): void;
    }
    interface Reject<TRejected> {
        (reason: TRejected): void;
    }
    interface Callback<TResolved, TRejected> {
        (resolve: Resolve<TResolved, TRejected>, reject: Reject<TRejected>): void;
    }
    type State = 'pending' | 'resolved' | 'rejected';
    interface Capability<TResolved = any, TRejected = any> {
        resolve: (value: TResolved) => void;
        reject: (reason: TRejected) => void;
        promise: Promise<TResolved, TRejected>;
    }
}
interface Promise<TResolved = any, TRejected = any> extends Promise.Template<TResolved, TRejected, Promise<TResolved, TRejected>> {
    _resolve: (value: TResolved) => void;
    _reject: (reason: TRejected) => void;
    _defaultReject: (reason: TRejected) => void;
    _next: (state: Promise.State, value: Promise.Like<TResolved>, reason: TRejected) => void;
    _isHead: T.Boolean;
    resolve: Promise.Resolve<TResolved, TRejected>;
    reject: Promise.Reject<TRejected>;
    then: (<T0Resolved, T1Resolved = never, T0Rejected = never, T1Rejected = never>(this: Promise<TResolved, TRejected>, onResolve: (value: TResolved) => Promise.Like<T0Resolved, T0Rejected>, onReject?: (reason: TRejected) => Promise.Like<T1Resolved, T1Rejected>) => Promise<T0Resolved | T1Resolved, (typeof onReject extends undefined ? TRejected : T1Rejected) | T0Rejected>);
    catch: <T0Resolved, T0Rejected = never>(this: Promise<TResolved, TRejected>, onReject: (reason: TRejected) => Promise.Like<T0Resolved, T0Rejected>) => Promise<TResolved | T0Resolved, T0Rejected>;
}
declare let Promise: Promise.Constructor;
export { Promise };
