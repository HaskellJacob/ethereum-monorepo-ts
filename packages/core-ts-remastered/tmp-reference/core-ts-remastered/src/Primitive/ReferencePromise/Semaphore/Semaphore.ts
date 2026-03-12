import {Promise} from 'lib/Primitive/ReferencePromise'
import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as D from 'lib/DataStructure'

interface SemaphoreSymbols {
  readonly Semaphore: unique symbol;
  readonly concurrency: unique symbol;
  readonly availability: unique symbol;
  readonly resolveReactions: unique symbol;
  readonly isLocked: unique symbol;
  readonly dispatch: unique symbol;
}
const SemaphoreSymbols = {
  Semaphore: Symbol('Semaphore'),
  concurrency: Symbol('concurrency'),
  availability: Symbol('availability'),
  resolveReactions: Symbol('resolveReactions'),
  isLocked: Symbol('isLocked'),
  dispatch: Symbol('dispatch'),
} as SemaphoreSymbols;
let _ = SemaphoreSymbols;

declare namespace Semaphore {
  interface Class {
    [_.Semaphore]: true;
  }
  interface Template<TSemaphore extends Semaphore.Class> extends Semaphore.Class {
    acquire: (this: TSemaphore) => Promise<Release>;
  }
  interface Constructor extends C.Class<Semaphore, [concurrency: T.Int]> {}

  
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
let Semaphore = (function (): Semaphore.Constructor {
  let Semaphore: Semaphore.Constructor;
  Semaphore = (function () {
    let Semaphore = new C.Class<Semaphore, [concurrency: T.Int]>(
      function (this, concurrency) {
        this[_.Semaphore] = true;
        this[_.availability] = this[_.concurrency] = concurrency;
        this[_.resolveReactions] = new D.CircularQueueES6();
      }
    );
    Semaphore.prototype.acquire = function (this) {
      let promise = new Promise<Semaphore.Release>();
      this[_.resolveReactions].enqueue(promise.resolve);
      if (!this[_.isLocked]()) {
        this[_.dispatch]();
      }
      return promise;
    };
    Semaphore.prototype[_.isLocked] = function (this) {
      return !(0 < this[_.availability])
    };
    Semaphore.prototype[_.dispatch] = function (this) {
      if (0 < this[_.resolveReactions].size()) {
        let resolve = this[_.resolveReactions].dequeue();
        this[_.availability]--;
        resolve(() => {
          this[_.availability]++;
          this[_.dispatch]();
        });
      }
    };
    Semaphore.prototype.private = function (this, name) {
      return this[_[name]];
    };
    return Semaphore;
  })();
  return P.Object.assign(Semaphore, {})
})();

export {Semaphore, SemaphoreSymbols}