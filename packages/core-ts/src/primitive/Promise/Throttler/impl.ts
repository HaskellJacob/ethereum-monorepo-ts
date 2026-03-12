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
import {$Promise as Promise} from 'lib/primitive/Promise/impl'
import {CircularQueue} from 'lib/data-structure/CircularQueue'

interface ThrottlerSymbols {
  readonly Throttler: unique symbol;
  readonly availability: unique symbol;
  readonly concurrency: unique symbol;
  readonly taskQueue: unique symbol;
  readonly tryNext: unique symbol;
  readonly isAvailable: unique symbol;
}
const ThrottlerSymbols = {
  Throttler: Symbol('Throttler'),
  availability: Symbol('Throttler.availability'),
  concurrency: Symbol('Throttler.concurrency'),
  taskQueue: Symbol('Throttler.taskQueue'),
  tryNext: Symbol('Throttler.tryNext'),
  isAvailable: Symbol('Throttler.isAvailable'),
} as ThrottlerSymbols;
let _ = ThrottlerSymbols;

declare module 'lib/primitive/Promise/Throttler/impl' {
  namespace Throttler  {
    interface KindToHKT {
      'Throttler': Throttler;
    }
  }
}
declare namespace Throttler {
  interface KindToHKT {}
  type Kind = keyof KindToHKT;
  type HKT<Throttler extends Throttler.Kind> = KindToHKT[Throttler];

  interface Template<
    Throttler extends Throttler.Kind
  > {
    [_.Throttler]: true;
    [_.concurrency]: T.Int;
    [_.availability]: T.Int;
    [_.taskQueue]: CircularQueue<Throttler.Task>;
    [_.isAvailable]: () => T.Bool;
    [_.tryNext]: () => void;
    Throttler: <TPrivateKey extends keyof (typeof _)>(key: TPrivateKey) => HKT<Throttler>[(typeof _)[TPrivateKey]];
    call:
      <TFn extends T.Fn>
      (fn: TFn, args: T.Fn.Args<TFn>, thisArg?: T.Any) => 
      T.Fn.Ret<TFn> extends infer TRet ? (
        {
          0: Promise<TRet>;
          1: TRet;
        }[T.Any.Extend<TRet, Promise>]
      ) :
      never;
  }

  namespace Super {
    interface Template<
      Throttler extends Throttler.Kind
    > {
      concurrency: () => T.Int;
      newThrottler: (concurrency: T.Int) => HKT<Throttler>; 
    }
  }

  namespace Sub {
    interface Template<
      Throttler extends Throttler.Kind
    >
    extends
    Throttler.Super.Template<Throttler>,
    Throttler.Template<Throttler> {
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
let Throttler = (function () {
  let Throttler = (
    (): $Class<Throttler, [concurrency: T.Int]> =>
    $applyL(ThrottlerSuper<'Throttler'>())
    ($applyR(_ => ThrottlerMixin<'Throttler'>()(_)))
    (_ => _)
  );
  let ThrottlerSuper = (
    <Throttler extends Throttler.Kind>(): $Class<Throttler.Super.Template<Throttler>, [concurrency: T.Int]> =>
    $applyL(new $Class<Throttler.Super.Template<Throttler>, [concurrency: T.Int]>(
      function (this, concurrency) {
        this[_.concurrency] = concurrency;
      }
    ))
    ($applyR(ThrottlerSuper => {
      ThrottlerSuper.prototype.concurrency = function (this: HKT<Throttler>) {
        return this[_.concurrency];
      };
      ThrottlerSuper.prototype.newThrottler = concurrency => (
        new (Throttler())(concurrency)
      );
      return ThrottlerSuper;
    }))
    (_ => _)
  );
  return TP.Object.assign(Throttler, $create<Throttler.Static>({
    Super: ThrottlerSuper,
  }));
})();
interface Throttler 
extends
Throttler.Sub.Template<'Throttler'> {
}

let ThrottlerMixin = (
  <Throttler extends Throttler.Kind>() =>
  new $Mixin<Throttler.Template<Throttler>, Throttler.Super.Template<Throttler>>(
    new $Class(function (this) {
      this[_.Throttler] = true;
      this[_.availability] = this[_.concurrency] = this.concurrency();
      this[_.taskQueue] = new CircularQueue();
    }),
    Throttler => {
      Throttler.prototype.Throttler = function (this: HKT<Throttler>, key) {
        return this[_[key]];
      };
      Throttler.prototype[_.isAvailable] = function (this: $Throttler) {
        return 0 < this[_.availability];
      };
      Throttler.prototype[_.tryNext] = function (this: $Throttler) {
        if (!this[_.taskQueue].isEmpty() && this[_.isAvailable]()) {
          let {resolve, reject, fn, args, thisArg} = this[_.taskQueue].dequeue();
          this[_.availability]--;
          Promise.resolve(() => new $Fn(fn).apply(thisArg, args))
            .then(f => f())
            .then(resolve, reject)
            .then(() => {
              this[_.availability]++;
              this[_.tryNext]();
            });
        }
      };
      Throttler.prototype.call = function (this: $Throttler, fn, args, thisArg = null) {
        type TFn = typeof fn;
        type TRet = (
          T.Fn.Ret<TFn> extends infer TRet ? (
            {
              0: Promise<TRet>;
              1: TRet;
            }[T.Any.Extend<TRet, Promise>]
          ) :
          never
        );
        return new (Promise())((resolve, reject) => {
          this[_.taskQueue].enqueue({resolve, reject, fn, args, thisArg});
          this[_.tryNext]();
        }) as TRet;
      };
      return Throttler;
    }
  )
);

import HKT = Throttler.HKT;
import $Throttler = Throttler;
export {Throttler, ThrottlerMixin, ThrottlerSymbols}