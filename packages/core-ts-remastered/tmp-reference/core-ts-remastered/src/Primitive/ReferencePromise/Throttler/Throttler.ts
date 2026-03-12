import {Promise} from 'lib/Primitive/ReferencePromise'
import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import * as D from 'lib/DataStructure'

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
  availability: Symbol('availability'),
  concurrency: Symbol('concurrency'),
  taskQueue: Symbol('taskQueue'),
  tryNext: Symbol('tryNext'),
  isAvailable: Symbol('isAvailable'),
} as ThrottlerSymbols;
let _ = ThrottlerSymbols;

declare namespace Throttler {
  interface Class {
    [_.Throttler]: true;
  }
  interface Template<TThrottler extends Throttler.Class> extends Throttler.Class {
    call: (
      <TFunction extends T.Function>
      (this: TThrottler, fn: TFunction, args: T.Function.Args<TFunction>, thisArg?: T.Any) => 
      T.Function.Ret<TFunction> extends infer TRet ? (
        {
          0: Promise<TRet>;
          1: TRet;
        }[T.Any.Extend<TRet, Promise>]
      ) :
      never
    )
  }
  interface Constructor extends C.Class<Throttler, [concurrency: T.Int]> {}

  interface Task {
    resolve: (value: T.Any) => void;
    reject: (reason: T.Any) => void;
    fn: T.Function;
    args: T.Any[];
    thisArg: T.Any;
  }
}
interface Throttler extends Throttler.Template<Throttler> {
  [_.concurrency]: T.Int;
  [_.availability]: T.Int;
  [_.taskQueue]: D.CircularQueue<Throttler.Task>;
  [_.isAvailable]: (this: Throttler) => T.Bool;
  [_.tryNext]: (this: Throttler) => void;
}
let Throttler = (function (): Throttler.Constructor {
  let Throttler: Throttler.Constructor;
  Throttler = (function () {
    let Throttler = new C.Class<Throttler, [concurrency: T.Int]>(
      function (this, concurrency) {
        this[_.Throttler] = true;
        this[_.availability] = this[_.concurrency] = concurrency;
        this[_.taskQueue] = new D.CircularQueueES6();
      }
    );
    Throttler.prototype.call = function (this, fn, args, thisArg = null) {
      type TFunction = typeof fn;
      type TRet = (
        T.Function.Ret<TFunction> extends infer TRet ? (
          {
            0: Promise<TRet>;
            1: TRet;
          }[T.Any.Extend<TRet, Promise>]
        ) :
        never
      );
      return new Promise((resolve, reject) => {
        this[_.taskQueue].enqueue({resolve, reject, fn, args, thisArg});
        this[_.tryNext]();
      }) as TRet;
    };
    Throttler.prototype[_.isAvailable] = function (this) {
      return 0 < this[_.availability];
    };
    Throttler.prototype[_.tryNext] = function (this) {
      if (!this[_.taskQueue].isEmpty() && this[_.isAvailable]()) {
        let {resolve, reject, fn, args, thisArg} = this[_.taskQueue].dequeue();
        this[_.availability]--;
        Promise.resolve(() => new C.Fn(fn).apply(thisArg, args))
          .then(f => f())
          .then(resolve, reject)
          .then(() => {
            this[_.availability]++;
            this[_.tryNext]();
          });
      }
    };
    return Throttler;
  })()
  return Throttler;
})();

export {Throttler, ThrottlerSymbols}