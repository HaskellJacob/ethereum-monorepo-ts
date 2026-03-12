import * as T from 'lib/type';
import * as $ from 'lib/$';
import { CallMethod } from 'lib/data-structure/common';
interface PromiseInternalKeys {
    readonly Promise: unique symbol;
    readonly resolveReactions: unique symbol;
    readonly rejectReactions: unique symbol;
    readonly status: unique symbol;
    readonly value: unique symbol;
    readonly reason: unique symbol;
}
declare const PromiseInternalKeys: PromiseInternalKeys;
declare let _: PromiseInternalKeys;
type _ = typeof _;
/**
 * T0 = TResolved,
 * T1 = TRejected
 */
declare namespace Promise {
    interface KindToHKT<T0, T1> {
    }
    type Kind = keyof KindToHKT<T.Any, T.Any>;
    type HKT<Promise extends Promise.Kind, T0, T1> = KindToHKT<T0, T1>[Promise];
    interface Template<Promise extends Promise.Kind, T0, T1> extends Promise.Template.Super<Promise, T0, T1>, Promise.Template.Mixin<Promise, T0, T1> {
    }
    namespace Template {
        interface Mixin<Promise extends Promise.Kind, T0, T1> {
            [_.Promise]: true;
            [_.resolveReactions]: Promise.ResolveReaction<T0>[];
            [_.rejectReactions]: Promise.RejectReation<T1>[];
            [_.status]: Promise.Status;
            /** undefined when status is pending */
            [_.value]: T0;
            /** undefined when status is pending */
            [_.reason]: T1;
            Promise: (CallMethod<(<TKey extends keyof Mixin<Promise, T0, T1>>(key: TKey) => Mixin<Promise, T0, T1>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Promise, T0, T1>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<Promise, T0, T1>;
            });
            constructor: $.Class<HKT<Promise, T0, T1>>;
            /** abstract */
            new: <T0, T1>(execute?: HKT.Execute<Promise, T0, T1>) => HKT<Promise, T0, T1>;
            newPromise: <T0, T1>(execute?: HKT.Execute<Promise, T0, T1>) => HKT<Promise, T0, T1>;
            clone: () => HKT<Promise, T0, T1>;
            resolve: HKT.Resolve<Promise, T0, T1>;
            reject: Promise.Reject<T1>;
            then: <T2 = T0, T3 = never, T4 = never, T5 = T1>(onResolve?: (value: T0) => HKT.Optional<Promise, T2, T3>, onReject?: (reason: T1) => HKT.Optional<Promise, T4, T5>) => HKT<Promise, T2 | T4, T3 | T5>;
            catch: <T2 = T0, T3 = T1>(onReject?: (reason: T1) => HKT.Optional<Promise, T2, T3>) => HKT<Promise, T2, T3>;
        }
        interface Super<Promise extends Promise.Kind, T0, T1> {
            ctorArgs: () => [execute?: HKT.Execute<Promise, T0, T1>];
        }
    }
    namespace HKT {
        interface Static<Promise extends Promise.Kind, T0 = T.Any, T1 = T.Any> {
            static: Static<Promise, T0, T1>;
            ES6: HKT.Static<Promise, T0, T1> & {
                new <T0, T1 = T.Any>(execute?: HKT.Execute<Promise, T0, T1>): HKT<Promise, T0, T1>;
                <T0, T1>(execute?: HKT.Execute<Promise, T0, T1>): void;
            };
            clone: () => ($.Class<HKT<Promise, T0, T1>, [execute?: HKT.Execute<Promise, T0, T1>]> & HKT.Static<Promise, T0, T1>);
            is: (target: T.Any) => target is HKT<Promise, T.Any, T.Any>;
            hof: Promise.HigherOrderFunctions;
            resolve: <T0 = void, T1 = never>(value?: HKT.Optional<Promise, T0, T1>) => HKT<Promise, T0, T1>;
            reject: <T1>(reason: T1) => HKT<Promise, never, T1>;
            await: (execute: (resolve: HKT.Resolve<Promise, void, never>) => void) => HKT<Promise, void, never>;
            all: <TOptionals extends HKT.Optional<T.Any, T.Any>[]>(...optionals: TOptionals) => HKT<Promise, {
                [K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>;
            }, {
                [K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>;
            }[T.Int]>;
            race: <TOptionals extends HKT.Optional<T.Any, T.Any>[]>(...optionals: TOptionals) => HKT<Promise, {
                [K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>;
            }[T.Int], {
                [K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>;
            }[T.Int]>;
            any: <TOptionals extends HKT.Optional<T.Any, T.Any>[]>(...optionals: TOptionals) => HKT<Promise, {
                [K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>;
            }[T.Int], {
                [K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>;
            }>;
        }
        interface Constructor<Promise extends Promise.Kind> extends HKT.Static<Promise> {
            <T0, T1>(): $.Class<HKT<Promise, T0, T1>, [execute?: HKT.Execute<Promise, T0, T1>]> & HKT.Static<Promise, T0, T1>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'Promise'> {
    }
    interface Constructor extends HKT.Constructor<'Promise'> {
    }
    interface Class extends Constructor {
        Super: <Promise extends Promise.Kind, T0, T1>() => $.Class<Promise.Template.Super<Promise, T0, T1>, [execute?: HKT.Execute<Promise, T0, T1>]>;
    }
    namespace HKT {
        type TResolved<Promise extends Promise.Kind, TOptional> = TOptional extends HKT<Promise, infer TResolved, T.Any> ? TResolved : never;
        type TRejected<Promise extends Promise.Kind, TOptional> = TOptional extends HKT<Promise, T.Any, infer TRejected> ? TRejected : never;
        type Optional<Promise extends Promise.Kind, T0, T1 = unknown> = T0 | HKT<Promise, T0, T1>;
        namespace Optional {
            type TResolved<Promise extends Promise.Kind, TOptional> = TOptional extends HKT.Optional<Promise, infer TResolved, T.Any> ? TResolved : never;
            type TRejected<Promise extends Promise.Kind, TOptional> = {
                0: never;
                1: HKT.TRejected<Promise, TOptional>;
            }[T.Any.Extend<TOptional, HKT<Promise, T.Any, T.Any>>];
        }
        interface Resolve<Promise extends Promise.Kind, T0, T1> {
            (value: HKT.Optional<Promise, T0, T1>): void;
        }
        interface Execute<Promise extends Promise.Kind, T0, T1> {
            (resolve: HKT.Resolve<Promise, T0, T1>, reject: Promise.Reject<T1>): void;
        }
    }
    type Status = 'pending' | 'resolved' | 'rejected';
    interface Reject<T1> {
        (reason: T1): void;
    }
    interface ResolveReaction<T0> {
        (value: T0): void;
    }
    interface RejectReation<T1> {
        (reason: T1): void;
    }
    type Optional<T0, T1> = HKT.Optional<'Promise', T0, T1>;
    interface Resolve<T0, T1> extends HKT.Resolve<'Promise', T0, T1> {
    }
    interface Execute<T0, T1> extends HKT.Execute<'Promise', T0, T1> {
    }
}
declare let PromiseMixin: <Promise extends keyof Promise.KindToHKT<any, any>, T0, T1>() => $.Mixin<Promise.Template.Mixin<Promise, T0, T1>, Promise.Template.Super<Promise, T0, T1>>;
declare let Promise: Promise.Class;
interface Promise<T0 = T.Any, T1 = T.Any> {
}
interface Promise<T0, T1> extends Promise.Template<'Promise', T0, T1> {
}
export { Promise, PromiseMixin };
export default Promise;
declare module 'lib/data-structure/Promise/impl' {
    namespace Promise {
        interface KindToHKT<T0, T1> {
            'Promise T0 T1': Promise<T0, T1>;
            'Promise T1 T0': Promise<T1, T0>;
            'Promise': Promise<T0, T1>;
            '_': {
                a: 1;
            };
        }
    }
}
