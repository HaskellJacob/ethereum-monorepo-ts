import * as T from 'lib/type';
import * as $ from 'lib/$';
import { CallMethod } from 'lib/data-structure/common';
import { Promise } from 'lib/data-structure/Promise/impl';
import { CircularQueue } from 'lib/data-structure/CircularQueue/impl';
interface ThrottlerInternalKeys {
    readonly Throttler: unique symbol;
    readonly availability: unique symbol;
    readonly concurrency: unique symbol;
    readonly taskQueue: unique symbol;
    readonly tryNext: unique symbol;
    readonly isAvailable: unique symbol;
}
declare const ThrottlerInternalKeys: ThrottlerInternalKeys;
declare let _: ThrottlerInternalKeys;
type _ = typeof _;
declare namespace Throttler {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Throttler extends Throttler.Kind, T0> = KindToHKT<T0>[Throttler];
    interface Template<Throttler extends Throttler.Kind, T0> extends Throttler.Template.Super<Throttler, T0>, Throttler.Template.Mixin<Throttler, T0> {
    }
    namespace Template {
        interface Mixin<Throttler extends Throttler.Kind, T0> {
            [_.Throttler]: true;
            [_.availability]: T.Int;
            [_.concurrency]: T.Int;
            [_.taskQueue]: CircularQueue<Throttler.Task>;
            [_.isAvailable]: () => T.Bool;
            [_.tryNext]: () => void;
            Throttler: CallMethod<(<TKey extends keyof Mixin<Throttler, T0>>(key: TKey) => Mixin<Throttler, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Throttler, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<Throttler, T0>;
            };
            constructor: $.Class<HKT<Throttler, T0>>;
            newThrottler: (concurrency?: T.Int) => HKT<Throttler, T0>;
            /** overridden */
            new: (concurrency?: T.Int) => HKT<Throttler, T0>;
            clone: () => HKT<Throttler, T0>;
            call: <TFunction extends T.Function>(fn: TFunction, args: T.Function.Args<TFunction>, thisArg?: T.Any) => T.Function.Ret<TFunction> extends infer TRet ? {
                0: Promise<TRet>;
                1: TRet;
            }[T.Any.Extend<TRet, Promise>] : never;
        }
        interface Super<Throttler extends Throttler.Kind, T0> {
            ctorArgs: () => [concurrency?: T.Int];
        }
    }
    namespace HKT {
        interface Static<Throttler extends Throttler.Kind, T0 = T.Any> {
            static: Static<Throttler, T0>;
            ES6: Static<Throttler, T0> & {
                new <T0>(concurrency?: T.Int): HKT<Throttler, T0>;
                (concurrency?: T.Int): void;
            };
            clone: () => Static<Throttler, T0>['ES6'];
            is: (target: T.Any) => target is HKT<Throttler, T.Any>;
            hof: Throttler.HigherOrderFunctions;
            concurrency: T.Int;
        }
        interface Constructor<Throttler extends Throttler.Kind> extends HKT.Static<Throttler> {
            <T0>(): $.Class<HKT<Throttler, T0>, [concurrency?: T.Int]> & HKT.Static<Throttler, T0>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'Throttler'> {
    }
    interface Constructor extends HKT.Constructor<'Throttler'> {
    }
    interface Class extends Constructor {
        Super: <Throttler extends Throttler.Kind, T0>() => $.Class<Throttler.Template.Super<Throttler, T0>, [concurrency?: T.Int]>;
    }
    interface Task {
        resolve: (value: T.Any) => void;
        reject: (reason: T.Any) => void;
        fn: T.Function;
        args: T.Any[];
        thisArg: T.Any;
    }
}
declare let ThrottlerMixin: <Throttler extends keyof Throttler.KindToHKT<any>, T0>() => $.Mixin<Throttler.Template.Mixin<Throttler, T0>, Throttler.Template.Super<Throttler, T0>>;
declare let Throttler: Throttler.Class;
interface Throttler<T0 = T.Any> {
}
interface Throttler<T0> extends Throttler.Template<'Throttler', T0> {
}
export { Throttler, ThrottlerMixin };
export default Throttler;
declare module 'lib/data-structure/Promise/Throttler/impl' {
    namespace Throttler {
        interface KindToHKT<T0> {
            'Throttler T0': Throttler<T0>;
            'Throttler': Throttler<T0>;
        }
    }
}
