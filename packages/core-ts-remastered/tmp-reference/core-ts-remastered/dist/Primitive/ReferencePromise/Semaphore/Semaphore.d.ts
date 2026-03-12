import { Promise } from 'lib/Primitive/ReferencePromise';
import * as T from 'lib/Type';
import * as C from 'lib/Common';
import * as D from 'lib/DataStructure';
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
declare namespace Semaphore {
    interface Class {
        [_.Semaphore]: true;
    }
    interface Template<TSemaphore extends Semaphore.Class> extends Semaphore.Class {
        acquire: (this: TSemaphore) => Promise<Release>;
    }
    interface Constructor extends C.Class<Semaphore, [concurrency: T.Int]> {
    }
    interface Resolve {
        (release: Release): void;
    }
    interface Release {
        (): void;
    }
}
interface Semaphore extends Semaphore.Template<Semaphore> {
    [_.concurrency]: T.Int;
    [_.availability]: T.Int;
    [_.resolveReactions]: D.CircularQueue<Semaphore.Resolve>;
    [_.isLocked]: (this: Semaphore) => T.Bool;
    [_.dispatch]: (this: Semaphore) => void;
    private: <TName extends keyof (typeof _)>(this: Semaphore, name: TName) => Semaphore[(typeof _)[TName]];
}
declare let Semaphore: Promise.Semaphore.Constructor;
export { Semaphore, SemaphoreSymbols };
