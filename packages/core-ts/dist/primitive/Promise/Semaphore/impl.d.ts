import * as T from 'lib/type';
import { $Class } from 'lib/class';
import { $Mixin } from 'lib/mixin';
import { $Promise } from 'lib/primitive/Promise/impl';
import { CircularQueue } from 'lib/data-structure/CircularQueue';
interface SemaphoreSymbols {
    readonly Semaphore: unique symbol;
    readonly concurrency: unique symbol;
    readonly availability: unique symbol;
    readonly resolveReactions: unique symbol;
    readonly isLocked: unique symbol;
    readonly dispatch: unique symbol;
}
declare const SemaphoreSymbols: SemaphoreSymbols;
declare let _: SemaphoreSymbols;
declare module 'lib/primitive/Promise/Semaphore/impl' {
    namespace Semaphore {
        interface KindToHKT {
            'Semaphore': Semaphore;
        }
    }
}
declare namespace Semaphore {
    interface KindToHKT {
    }
    type Kind = keyof KindToHKT;
    type HKT<Semaphore extends Semaphore.Kind> = KindToHKT[Semaphore];
    interface Template<Semaphore extends Semaphore.Kind> {
        [_.Semaphore]: true;
        [_.concurrency]: T.Int;
        [_.availability]: T.Int;
        [_.resolveReactions]: CircularQueue<Semaphore.Resolve>;
        [_.isLocked]: () => T.Bool;
        [_.dispatch]: () => void;
        Semaphore: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => HKT<Semaphore>[(typeof _)[TPrivateKey]];
        acquire: () => $Promise<Semaphore.Release>;
    }
    namespace Super {
        interface Template<Semaphore extends Semaphore.Kind> {
            concurrency: () => T.Int;
            newSemaphore: (concurrency: T.Int) => HKT<Semaphore>;
        }
    }
    namespace Sub {
        interface Template<Semaphore extends Semaphore.Kind> extends Semaphore.Super.Template<Semaphore>, Semaphore.Template<Semaphore> {
        }
    }
    interface Resolve {
        (release: Release): void;
    }
    interface Release {
        (): void;
    }
    interface Static {
        Super: <Semaphore extends Semaphore.Kind>() => $Class<Semaphore.Super.Template<Semaphore>, [concurrency: T.Int]>;
    }
}
declare let Semaphore: (() => $Class<Semaphore, [concurrency: T.Int]>) & $Semaphore.Static;
interface Semaphore extends Semaphore.Sub.Template<'Semaphore'> {
}
declare let SemaphoreMixin: <Semaphore extends "Semaphore">() => $Mixin<$Semaphore.Template<Semaphore>, $Semaphore.Super.Template<Semaphore>>;
import $Semaphore = Semaphore;
export { Semaphore, SemaphoreMixin, SemaphoreSymbols };
