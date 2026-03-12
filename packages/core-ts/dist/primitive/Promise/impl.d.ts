import * as T from 'lib/type';
import { $Class } from 'lib/class';
import { Array } from 'lib/primitive/ArrayProxy';
interface $PromiseSymbols {
    readonly Promise: unique symbol;
    readonly TResolved: unique symbol;
    readonly TRejected: unique symbol;
    readonly resolveReactions: unique symbol;
    readonly rejectReactions: unique symbol;
    readonly status: unique symbol;
    readonly value: unique symbol;
    readonly reason: unique symbol;
}
declare const $PromiseSymbols: $PromiseSymbols;
declare let _: $PromiseSymbols;
declare module 'lib/primitive/Promise/impl' {
    namespace $Promise {
        interface KindToHKT<T0, T1> {
            'Promise': $Promise<T0, T1>;
            'Promise T0 T1': $Promise<T0, T1>;
        }
    }
}
declare namespace $Promise {
    interface KindToHKT<T0, T1> {
    }
    type Kind = keyof KindToHKT<T.Any, T.Any>;
    type HKT<Promise extends $Promise.Kind, T0, T1> = KindToHKT<T0, T1>[Promise];
    interface Template<Promise extends $Promise.Kind, T0, T1> {
        [_.Promise]: true;
        [_.TResolved]: T0;
        [_.TRejected]: T1;
        [_.resolveReactions]: Array<T.Fn<[value: T0], void>>;
        [_.rejectReactions]: Array<T.Fn<[reason: T1], void>>;
        [_.status]: $Promise.Status;
        [_.value]: T0;
        [_.reason]: T1;
        resolve: $Promise.Resolve.Template<Promise, T0, T1>;
        reject: $Promise.Reject.Template<Promise, T1>;
        then: <T2 = T0, T3 = never, T4 = never, T5 = T1>(onResolve?: (value: T0) => $Promise.Maybe.Template<Promise, T2, T3>, onReject?: (reason: T1) => $Promise.Maybe.Template<Promise, T4, T5>) => HKT<Promise, T2 | T4, T3 | T5>;
        catch: <T2 = never, T3 = T1>(onReject?: (reason: T1) => $Promise.Maybe.Template<Promise, T2, T3>) => HKT<Promise, T0 | T2, T3>;
    }
    namespace Super {
        interface Template<Promise extends $Promise.Kind, T0, T1> {
            executor: $Promise.Executor.Template<Promise, T0, T1>;
            new$Promise: <T0, T1>(executor?: $Promise.Executor.Template<Promise, T0, T1>) => HKT<Promise, T0, T1>;
        }
    }
    namespace Sub {
        interface Template<Promise extends $Promise.Kind, T0, T1> extends $Promise.Super.Template<Promise, T0, T1>, $Promise.Template<Promise, T0, T1> {
        }
    }
    type Status = 'pending' | 'resolved' | 'rejected';
    type TResolved<TPromise> = TPromise extends $Promise<infer TResolved, T.Any> ? TResolved : never;
    type TRejected<TPromise> = TPromise extends $Promise<T.Any, infer TRejected> ? TRejected : never;
    namespace Maybe {
        type Template<Promise extends $Promise.Kind, T0, T1> = HKT<Promise, T0, T1> | T0;
        type TResolved<TPromise> = (TPromise extends $Promise<infer T0, T.Any> ? T0 : TPromise);
        type TRejected<TPromise> = (TPromise extends $Promise<T.Any, infer T1> ? T1 : never);
    }
    type Maybe<T0 = T.Any, T1 = T.Any> = $Promise.Maybe.Template<'Promise', T0, T1>;
    type Resolve<T0, T1> = $Promise.Resolve.Template<'Promise', T0, T1>;
    namespace Resolve {
        type Template<Promise extends $Promise.Kind, T0, T1> = (value: $Promise.Maybe.Template<Promise, T0, T1>) => void;
    }
    type Reject<T1> = $Promise.Reject.Template<'Promise', T1>;
    namespace Reject {
        type Template<Promise extends $Promise.Kind, T1> = (reason: T1) => void;
    }
    type Executor<T0, T1> = $Promise.Executor.Template<'Promise', T0, T1>;
    namespace Executor {
        interface Template<Promise extends $Promise.Kind, T0, T1> {
            (resolve: $Promise.Resolve.Template<Promise, T0, T1>, reject: $Promise.Reject.Template<Promise, T1>): void;
        }
    }
    interface Static {
        Super: <Promise extends $Promise.Kind, T0, T1>() => $Class<$Promise.Super.Template<Promise, T0, T1>, [executor: $Promise.Executor.Template<Promise, T0, T1>]>;
        is: (target: T.Any) => target is $Promise;
        resolve: <T0 = void, T1 = never>(value?: $Promise.Maybe<T0, T1>) => $Promise<T0, T1>;
        reject: <T1>(reason: T1) => $Promise<never, T1>;
        await: (ms: T.Int) => $Promise<void, never>;
        all: (<TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => $Promise<{
            [K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>;
        }, {
            [K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>;
        }[T.Int]>);
        race: (<TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => $Promise<{
            [K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>;
        }[T.Int], {
            [K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>;
        }[T.Int]>);
        any: (<TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => $Promise<{
            [K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>;
        }[T.Int], {
            [K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>;
        }>);
    }
}
declare let $Promise: (<T0, T1>() => $Class<$Promise<T0, T1>, [executor?: $Promise.Executor<T0, T1>]>) & Promise.Static;
interface $Promise<T0 = T.Any, T1 = T.Any> extends $Promise.Sub.Template<'Promise', T0, T1> {
}
import Promise = $Promise;
export { $Promise };
