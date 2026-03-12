import * as T from 'lib/type'
import * as TP from 'lib/type-primitive'
import {$Class} from 'lib/class'
import {$Fn} from 'lib/function'
import {$Mixin} from 'lib/mixin'
import {
  $placeholder,
  $applyL,
  $applyR,
  $call,
  $cast,
  $upcast,
  $create,
  $tryCatch,
} from 'lib/common'
import {$trampoline} from 'lib/trampoline'
import {$Promise} from 'lib/primitive/Promise/impl'
import {CircularQueue} from 'lib/data-structure/CircularQueue'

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
  concurrency: Symbol('Semaphore.concurrency'),
  availability: Symbol('Semaphore.availability'),
  resolveReactions: Symbol('Semaphore.resolveReactions'),
  isLocked: Symbol('Semaphore.isLocked'),
  dispatch: Symbol('Semaphore.dispatch'),
} as SemaphoreSymbols;
let _ = SemaphoreSymbols;

declare module 'lib/primitive/Promise/Semaphore/impl' {
  namespace Semaphore  {
    interface KindToHKT {
      'Semaphore': Semaphore;
    }
  }
}
declare namespace Semaphore {
  interface KindToHKT {}
  type Kind = keyof KindToHKT;
  type HKT<Semaphore extends Semaphore.Kind> = KindToHKT[Semaphore];

  interface Template<
    Semaphore extends Semaphore.Kind
  > {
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
    interface Template<
      Semaphore extends Semaphore.Kind
    > {
      concurrency: () => T.Int;
      newSemaphore: (concurrency: T.Int) => HKT<Semaphore>; 
    }
  }

  namespace Sub {
    interface Template<
      Semaphore extends Semaphore.Kind
    >
    extends
    Semaphore.Super.Template<Semaphore>,
    Semaphore.Template<Semaphore> {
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
let Semaphore = (function () {
  let Semaphore = (
    (): $Class<Semaphore, [concurrency: T.Int]> =>
    $applyL(SemaphoreSuper<'Semaphore'>())
    ($applyR(_ => SemaphoreMixin<'Semaphore'>()(_)))
    (_ => _)
  );
  let SemaphoreSuper = (
    <Semaphore extends Semaphore.Kind>(): $Class<Semaphore.Super.Template<Semaphore>, [concurrency: T.Int]> =>
    $applyL(new $Class<Semaphore.Super.Template<Semaphore>, [concurrency: T.Int]>(
      function (this, concurrency) {
        this[_.concurrency] = concurrency;
      }
    ))
    ($applyR(SemaphoreSuper => {
      SemaphoreSuper.prototype.concurrency = function (this: HKT<Semaphore>) {
        return this[_.concurrency];
      };
      SemaphoreSuper.prototype.newSemaphore = concurrency => (
        new ($Semaphore())(concurrency)
      );
      return SemaphoreSuper;
    }))
    (_ => _)
  );
  return TP.Object.assign(Semaphore, $create<Semaphore.Static>({
    Super: SemaphoreSuper,
  }));
})();
interface Semaphore 
extends
Semaphore.Sub.Template<'Semaphore'> {
}

let SemaphoreMixin = (
  <Semaphore extends Semaphore.Kind>() =>
  new $Mixin<Semaphore.Template<Semaphore>, Semaphore.Super.Template<Semaphore>>(
    new $Class(function (this) {
      this[_.Semaphore] = true;
      this[_.availability] = this[_.concurrency] = this.concurrency();
      this[_.resolveReactions] = new CircularQueue();
    }),
    Semaphore => {
      Semaphore.prototype.Semaphore = function (this: HKT<Semaphore>, key) {
        return this[_[key]];
      };
      Semaphore.prototype.acquire = function (this: $Semaphore) {
        let promise = new ($Promise<Semaphore.Release, T.Any>())();
        this[_.resolveReactions].enqueue(promise.resolve);
        if (!this[_.isLocked]()) {
          this[_.dispatch]();
        }
        return promise;
      };
      Semaphore.prototype[_.isLocked] = function (this: $Semaphore) {
        return !(0 < this[_.availability])
      };
      Semaphore.prototype[_.dispatch] = function (this: $Semaphore) {
        if (0 < this[_.resolveReactions].size()) {
          let resolve = this[_.resolveReactions].dequeue();
          this[_.availability]--;
          resolve(() => {
            this[_.availability]++;
            this[_.dispatch]();
          });
        }
      };
      return Semaphore;
    }
  )
);

import HKT = Semaphore.HKT;
import $Semaphore = Semaphore;
export {Semaphore, SemaphoreMixin, SemaphoreSymbols}