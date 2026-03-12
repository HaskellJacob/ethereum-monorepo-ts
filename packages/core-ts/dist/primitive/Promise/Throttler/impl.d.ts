import * as T from 'lib/type';
import { $Class } from 'lib/class';
import { $Mixin } from 'lib/mixin';
import { $Promise as Promise } from 'lib/primitive/Promise/impl';
import { CircularQueue } from 'lib/data-structure/CircularQueue';
interface ThrottlerSymbols {
    readonly Throttler: unique symbol;
    readonly availability: unique symbol;
    readonly concurrency: unique symbol;
    readonly taskQueue: unique symbol;
    readonly tryNext: unique symbol;
    readonly isAvailable: unique symbol;
}
declare const ThrottlerSymbols: ThrottlerSymbols;
declare let _: ThrottlerSymbols;
declare module 'lib/primitive/Promise/Throttler/impl' {
    namespace Throttler {
        interface KindToHKT {
            'Throttler': Throttler;
        }
    }
}
declare namespace Throttler {
    interface KindToHKT {
    }
    type Kind = keyof KindToHKT;
    type HKT<Throttler extends Throttler.Kind> = KindToHKT[Throttler];
    interface Template<Throttler extends Throttler.Kind> {
        [_.Throttler]: true;
        [_.concurrency]: T.Int;
        [_.availability]: T.Int;
        [_.taskQueue]: CircularQueue<Throttler.Task>;
        [_.isAvailable]: () => T.Bool;
        [_.tryNext]: () => void;
        Throttler: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => HKT<Throttler>[(typeof _)[TPrivateKey]];
        call: <TFn extends T.Fn>(fn: TFn, args: T.Fn.Args<TFn>, thisArg?: T.Any) => T.Fn.Ret<TFn> extends infer TRet ? ({
            0: Promise<TRet>;
            1: TRet;
        }[T.Any.Extend<TRet, Promise>]) : never;
    }
    namespace Super {
        interface Template<Throttler extends Throttler.Kind> {
            concurrency: () => T.Int;
            newThrottler: (concurrency: T.Int) => HKT<Throttler>;
        }
    }
    namespace Sub {
        interface Template<Throttler extends Throttler.Kind> extends Throttler.Super.Template<Throttler>, Throttler.Template<Throttler> {
        }
    }
    interface Static {
        Super: <Throttler extends Throttler.Kind>() => $Class<Throttler.Super.Template<Throttler>, [concurrency: T.Int]>;
    }
    interface Task {
        resolve: (value: T.Any) => void;
        reject: (reason: T.Any) => void;
        fn: T.Fn;
        args: T.Any[];
        thisArg: T.Any;
    }
}
declare let Throttler: (() => $Class<Throttler, [concurrency: T.Int]>) & $Throttler.Static;
interface Throttler extends Throttler.Sub.Template<'Throttler'> {
}
declare let ThrottlerMixin: <Throttler extends "Throttler">() => $Mixin<$Throttler.Template<Throttler>, $Throttler.Super.Template<Throttler>>;
import $Throttler = Throttler;
export { Throttler, ThrottlerMixin, ThrottlerSymbols };
