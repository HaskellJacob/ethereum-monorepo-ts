import * as T from 'lib/type'
import * as $ from 'lib/$'
import {CallMethod, callMethod} from 'lib/data-structure/common'
import {Promise} from 'lib/data-structure/Promise/impl'
import {CircularQueue} from 'lib/data-structure/CircularQueue/impl'

interface ThrottlerInternalKeys {
  readonly Throttler: unique symbol;
  readonly availability: unique symbol;
  readonly concurrency: unique symbol;
  readonly taskQueue: unique symbol;
  readonly tryNext: unique symbol;
  readonly isAvailable: unique symbol;
}
const ThrottlerInternalKeys = {
  Throttler: Symbol(),
  availability: Symbol(),
  concurrency: Symbol(),
  taskQueue: Symbol(),
  tryNext: Symbol(),
  isAvailable: Symbol(),
} as ThrottlerInternalKeys;
let _ = ThrottlerInternalKeys;
type _ = typeof _;

declare namespace Throttler {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Throttler extends Throttler.Kind, T0> = KindToHKT<T0>[Throttler];

  interface Template<
    Throttler extends Throttler.Kind,
    T0
  > extends
  Throttler.Template.Super<Throttler, T0>,
  Throttler.Template.Mixin<Throttler, T0> {}

  namespace Template {
    interface Mixin<
      Throttler extends Throttler.Kind,
      T0
    > {
      [_.Throttler]: true;
      [_.availability]: T.Int;
      [_.concurrency]: T.Int;
      [_.taskQueue]: CircularQueue<Throttler.Task>;
      [_.isAvailable]: () => T.Bool;
      [_.tryNext]: () => void;
      Throttler: 
        CallMethod<
          <TKey extends keyof Mixin<Throttler, T0>>(key: TKey) => Mixin<Throttler, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Throttler, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<Throttler, T0>};
      constructor: $.Class<HKT<Throttler, T0>>;
      newThrottler: (concurrency?: T.Int) => HKT<Throttler, T0>;
      /** overridden */
      new: (concurrency?: T.Int) => HKT<Throttler, T0>;
      clone: () => HKT<Throttler, T0>;

      call:
        <TFunction extends T.Function>
        (fn: TFunction, args: T.Function.Args<TFunction>, thisArg?: T.Any) => 
        T.Function.Ret<TFunction> extends infer TRet ?
        {
          0: Promise<TRet>;
          1: TRet;
        }[T.Any.Extend<TRet, Promise>] :
        never;
    }
    interface Super<
      Throttler extends Throttler.Kind,
      T0
    > {
      ctorArgs: () => [concurrency?: T.Int];
    }
  }

  namespace HKT {
    interface Static<
      Throttler extends Throttler.Kind,
      T0 = T.Any
    > {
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
    interface Constructor<
      Throttler extends Throttler.Kind
    > extends HKT.Static<Throttler> {
      <T0>(): 
      $.Class<HKT<Throttler, T0>, [concurrency?: T.Int]> &
      HKT.Static<Throttler, T0>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'Throttler'> {}
  interface Constructor extends HKT.Constructor<'Throttler'> {}
  interface Class extends Constructor {
    Super: 
      <Throttler extends Throttler.Kind, T0>() => 
      $.Class<Throttler.Template.Super<Throttler, T0>, [concurrency?: T.Int]>;
  }

  interface Task {
    resolve: (value: T.Any) => void;
    reject: (reason: T.Any) => void;
    fn: T.Function;
    args: T.Any[];
    thisArg: T.Any;
  }
}

let ThrottlerMixin = (
  <Throttler extends Throttler.Kind, T0>() =>
  new $.Mixin<Throttler.Template.Mixin<Throttler, T0>, Throttler.Template.Super<Throttler, T0>>(
    new $.Class(function (this) {
      let [concurrency = this.Throttler.static.concurrency] = this.ctorArgs();
      this[_.Throttler] = true;
      this[_.availability] = this[_.concurrency] = concurrency;
      this[_.taskQueue] = new CircularQueue.ES6;
    }),
    Throttler => {
      Throttler.prototype.Throttler = callMethod(Throttler, _) as typeof Throttler['prototype']['Throttler'];

      let Static = Throttler.prototype.Throttler.static;
      Static = Throttler.prototype.Throttler.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<Throttler, T.Any> => 
        target !== undefined && target !== null && target[_.Throttler] === true
      );
      Static.concurrency = 2;

      Throttler.prototype.new = function(this: HKT<'Throttler', T0>, concurrency) {
        return newThrottler(this, concurrency) as HKT<Throttler, T0>;
      };
      Throttler.prototype.newThrottler = function (this: HKT<'Throttler', T0>, concurrency) {
        return this.new(concurrency) as HKT<Throttler, T0>;
      };
      
      Throttler.prototype[_.isAvailable] = function (this: HKT<'Throttler', T0>) {
        return 0 < this[_.availability];
      };
      Throttler.prototype[_.tryNext] = function (this: HKT<'Throttler', T0>) {
        if (!this[_.taskQueue].isEmpty() && this[_.isAvailable]()) {
          let {resolve, reject, fn, args, thisArg} = this[_.taskQueue].dequeue();
          this[_.availability]--;
          Promise.resolve(() => new $.Function(fn).apply(thisArg, args))
            .then(f => f())
            .then(resolve, reject)
            .then(() => {
              this[_.availability]++;
              this[_.tryNext]();
            });
        }
      };

      Throttler.prototype.call = function (this: HKT<'Throttler', T0>, fn, args, thisArg = null) {
        return $.placeholder(
          new Promise.ES6<T.Any, T.Any>((resolve, reject) => {
            this[_.taskQueue].enqueue({resolve, reject, fn, args, thisArg});
            this[_.tryNext]();
          })
        );
      }
      return Throttler;
    }
  )
);

let Throttler = (function (): Throttler.Class {
  let Throttler: Throttler.Class;
  Throttler = (
    <T0>() => {
      let Throttler:
        $.Class<HKT<'Throttler', T0>, [concurrency?: T.Int]> &
        HKT.Static<'Throttler'> & 
        {hof: Throttler.HigherOrderFunctions};
      Throttler = (function (): $.Class<HKT<'Throttler', T0>, [concurrency?: T.Int]> {
        return 0 ||
        $.applyL(ThrottlerSuper<'Throttler', T0>())
        ($.applyR(_ => ThrottlerMixin<'Throttler', T0>()(_)))
        (_ => _);
      })() as typeof Throttler;
      let cloneThrottler = () => ThrottlerThunk<T0>();
      cloneThrottler = () => {
        let NextThrottler = ThrottlerThunk<T0>();
        let callMethod = NextThrottler.prototype.Throttler;
        $.Class.clone(Throttler, NextThrottler);
        NextThrottler.prototype.Throttler = callMethod;
        NextThrottler.concurrency = Throttler.concurrency;
        return NextThrottler;
      };

      Throttler.static = Throttler.prototype.Throttler.static;
      Throttler.static.static = Throttler.static;

      Throttler.static.ES6 = Throttler;
      Throttler.static.clone = cloneThrottler;
      Throttler.static.hof = {};
      $.initializeProperties(Throttler.static, Throttler);
      return Throttler;
    }
  ) as Throttler.Constructor as Throttler.Class;
  let ThrottlerThunk = Throttler;
  Throttler.Super = (
    <Throttler extends Throttler.Kind, T0>():
    $.Class<Throttler.Template.Super<Throttler, T0>, [concurrency?: T.Int]> =>
    $.applyL
    (new $.Class<Throttler.Template.Super<Throttler, T0>, [concurrency?: T.Int]>(
      function (this, concurrency) {
        this.ctorArgs = () => [concurrency];
      }
    ))
    ($.applyR(Super => {
      Super.prototype.ctorArgs = () => {throw new ReferenceError};
      return Super;
    }))
    (_ => _)
  );
  let ThrottlerSuper = Throttler.Super;
  $.initializeProperties(Throttler().static, Throttler, 'ES6', 'clone', 'is', 'hof', 'concurrency');
  return Throttler;
})();

interface Throttler<T0 = T.Any> {}
interface Throttler<T0>
extends
Throttler.Template<'Throttler', T0> {}

export {Throttler, ThrottlerMixin}
export default Throttler;

import HKT = Throttler.HKT;
let newThrottler = (
  <T0>(thisArg: HKT<'Throttler', T.Any>, concurrency?: T.Int): 
  HKT<'Throttler', T0> => 
  new (thisArg.constructor/* || Throttler<T0>()*/)(concurrency)
);

declare module 'lib/data-structure/Promise/Throttler/impl' {
  namespace Throttler  {
    interface KindToHKT<T0> {
      'Throttler T0': Throttler<T0>;
      'Throttler': Throttler<T0>;
    }
  }
}