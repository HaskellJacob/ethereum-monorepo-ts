import * as T from 'lib/type';
import * as $ from 'lib/$';
import { CallMethod } from 'lib/data-structure/common';
import { Promise } from 'lib/data-structure/Promise/impl';
import { CircularQueue } from 'lib/data-structure/CircularQueue/impl';
interface SemaphoreInternalKeys {
    readonly Semaphore: unique symbol;
    readonly concurrency: unique symbol;
    readonly availability: unique symbol;
    readonly resolveReactions: unique symbol;
    readonly isLocked: unique symbol;
    readonly dispatch: unique symbol;
}
declare const SemaphoreInternalKeys: SemaphoreInternalKeys;
declare let _: SemaphoreInternalKeys;
type _ = typeof _;
declare namespace Semaphore {
    interface KindToHKT<T0> {
    }
    type Kind = keyof KindToHKT<T.Any>;
    type HKT<Semaphore extends Semaphore.Kind, T0> = KindToHKT<T0>[Semaphore];
    interface Template<Semaphore extends Semaphore.Kind, T0> extends Semaphore.Template.Super<Semaphore, T0>, Semaphore.Template.Mixin<Semaphore, T0> {
    }
    namespace Template {
        interface Mixin<Semaphore extends Semaphore.Kind, T0> {
            [_.Semaphore]: true;
            [_.concurrency]: T.Int;
            [_.availability]: T.Int;
            [_.resolveReactions]: CircularQueue<Semaphore.Resolve>;
            [_.isLocked]: () => T.Bool;
            [_.dispatch]: () => void;
            Semaphore: CallMethod<(<TKey extends keyof Mixin<Semaphore, T0>>(key: TKey) => Mixin<Semaphore, T0>[TKey]), <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Semaphore, T0>[(typeof _)[TInternalKey]]> & {
                static: HKT.Static<Semaphore, T0>;
            };
            constructor: $.Class<HKT<Semaphore, T0>>;
            newSemaphore: (concurrency?: T.Int) => HKT<Semaphore, T0>;
            /** overridden */
            new: (concurrency?: T.Int) => HKT<Semaphore, T0>;
            clone: () => HKT<Semaphore, T0>;
            isIdle: () => T.Bool;
            acquire: () => Promise<Release>;
            /** experimental */
            waitUntilIdle: () => Promise<Release>;
            /** experimental */
            pollUntilIdle: (poll: (next: () => void) => void) => Promise<Release>;
        }
        interface Super<Semaphore extends Semaphore.Kind, T0> {
            ctorArgs: () => [concurrency?: T.Int];
        }
    }
    namespace HKT {
        interface Static<Semaphore extends Semaphore.Kind, T0 = T.Any> {
            static: Static<Semaphore, T0>;
            ES6: Static<Semaphore, T0> & {
                new <T0>(concurrency?: T.Int): HKT<Semaphore, T0>;
                (concurrency?: T.Int): void;
            };
            clone: () => Static<Semaphore, T0>['ES6'];
            is: (target: T.Any) => target is HKT<Semaphore, T.Any>;
            hof: Semaphore.HigherOrderFunctions;
            concurrency: T.Int;
        }
        interface Constructor<Semaphore extends Semaphore.Kind> extends HKT.Static<Semaphore> {
            <T0>(): $.Class<HKT<Semaphore, T0>, [concurrency?: T.Int]> & HKT.Static<Semaphore, T0>;
        }
    }
    interface HigherOrderFunctions {
    }
    interface Static extends HKT.Static<'Semaphore'> {
    }
    interface Constructor extends HKT.Constructor<'Semaphore'> {
    }
    interface Class extends Constructor {
        Super: <Semaphore extends Semaphore.Kind, T0>() => $.Class<Semaphore.Template.Super<Semaphore, T0>, [concurrency?: T.Int]>;
    }
    interface Resolve {
        (release: Release): void;
    }
    interface Release {
        (): void;
    }
}
declare let SemaphoreMixin: <Semaphore extends keyof Semaphore.KindToHKT<any>, T0>() => $.Mixin<Semaphore.Template.Mixin<Semaphore, T0>, Semaphore.Template.Super<Semaphore, T0>>;
declare let Semaphore: Semaphore.Class;
interface Semaphore<T0 = T.Any> {
}
interface Semaphore<T0> extends Semaphore.Template<'Semaphore', T0> {
}
export { Semaphore, SemaphoreMixin };
export default Semaphore;
declare module 'lib/data-structure/Promise/Semaphore/impl' {
    namespace Semaphore {
        interface KindToHKT<T0> {
            'Semaphore T0': Semaphore<T0>;
            'Semaphore': Semaphore<T0>;
        }
    }
}
