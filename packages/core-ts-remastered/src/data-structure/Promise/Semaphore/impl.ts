import * as T from 'lib/type'
import * as $ from 'lib/$'
import {CallMethod, callMethod} from 'lib/data-structure/common'
import {Promise} from 'lib/data-structure/Promise/impl'
import {CircularQueue} from 'lib/data-structure/CircularQueue/impl'

interface SemaphoreInternalKeys {
  readonly Semaphore: unique symbol;
  readonly concurrency: unique symbol;
  readonly availability: unique symbol;
  readonly resolveReactions: unique symbol;
  readonly isLocked: unique symbol;
  readonly dispatch: unique symbol;
}
const SemaphoreInternalKeys = {
  Semaphore: Symbol(),
  concurrency: Symbol(),
  availability: Symbol(),
  resolveReactions: Symbol(),
  isLocked: Symbol(),
  dispatch: Symbol(),
} as SemaphoreInternalKeys;
let _ = SemaphoreInternalKeys;
type _ = typeof _;

declare namespace Semaphore {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Semaphore extends Semaphore.Kind, T0> = KindToHKT<T0>[Semaphore];

  interface Template<
    Semaphore extends Semaphore.Kind,
    T0
  > extends
  Semaphore.Template.Super<Semaphore, T0>,
  Semaphore.Template.Mixin<Semaphore, T0> {}

  namespace Template {
    interface Mixin<
      Semaphore extends Semaphore.Kind,
      T0
    > {
      [_.Semaphore]: true;
      [_.concurrency]: T.Int;
      [_.availability]: T.Int;
      [_.resolveReactions]: CircularQueue<Semaphore.Resolve>;
      [_.isLocked]: () => T.Bool;
      [_.dispatch]: () => void;
      Semaphore: 
        CallMethod<
          <TKey extends keyof Mixin<Semaphore, T0>>(key: TKey) => Mixin<Semaphore, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Semaphore, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<Semaphore, T0>};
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
    interface Super<
      Semaphore extends Semaphore.Kind,
      T0
    > {
      ctorArgs: () => [concurrency?: T.Int];
    }
  }

  namespace HKT {
    interface Static<
      Semaphore extends Semaphore.Kind,
      T0 = T.Any
    > {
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
    interface Constructor<
      Semaphore extends Semaphore.Kind
    > extends HKT.Static<Semaphore> {
      <T0>(): 
      $.Class<HKT<Semaphore, T0>, [concurrency?: T.Int]> &
      HKT.Static<Semaphore, T0>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'Semaphore'> {}
  interface Constructor extends HKT.Constructor<'Semaphore'> {}
  interface Class extends Constructor {
    Super: 
      <Semaphore extends Semaphore.Kind, T0>() => 
      $.Class<Semaphore.Template.Super<Semaphore, T0>, [concurrency?: T.Int]>;
  }

  interface Resolve {
    (release: Release): void;
  }
  interface Release {
    (): void;
  }
}

let SemaphoreMixin = (
  <Semaphore extends Semaphore.Kind, T0>() =>
  new $.Mixin<Semaphore.Template.Mixin<Semaphore, T0>, Semaphore.Template.Super<Semaphore, T0>>(
    new $.Class(function (this) {
      let [concurrency = this.Semaphore.static.concurrency] = this.ctorArgs();
      this[_.Semaphore] = true;
      this[_.availability] = this[_.concurrency] = concurrency;
      this[_.resolveReactions] = new CircularQueue.ES6();
    }),
    Semaphore => {
      Semaphore.prototype.Semaphore = callMethod(Semaphore, _) as typeof Semaphore['prototype']['Semaphore'];

      let Static = Semaphore.prototype.Semaphore.static;
      Static = Semaphore.prototype.Semaphore.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<Semaphore, T.Any> => 
        target !== undefined && target !== null && target[_.Semaphore] === true
      );
      Static.concurrency = 2;

      Semaphore.prototype.new = function(this: HKT<'Semaphore', T0>, concurrency) {
        return newSemaphore(this, concurrency) as HKT<Semaphore, T0>;
      };
      Semaphore.prototype.newSemaphore = function (this: HKT<'Semaphore', T0>, concurrency) {
        return this.new(concurrency) as HKT<Semaphore, T0>;
      };

      Semaphore.prototype[_.isLocked] = function (this: HKT<'Semaphore', T0>) {
        return !(0 < this[_.availability])
      };
      Semaphore.prototype[_.dispatch] = function (this: HKT<'Semaphore', T0>) {
        if (0 < this[_.resolveReactions].size()) {
          let resolve = this[_.resolveReactions].dequeue();
          this[_.availability]--;
          resolve(() => {
            this[_.availability]++;
            this[_.dispatch]();
          });
        }
      };
      Semaphore.prototype.isIdle = function (this: HKT<'Semaphore', T0>) {
        return this[_.availability] == this[_.concurrency];
      };
      Semaphore.prototype.acquire = function (this: HKT<'Semaphore', T0>) {
        let promise: Promise<Semaphore.Release>;
        promise = new Promise.ES6;
        this[_.resolveReactions].enqueue(promise.resolve);
        if (!this[_.isLocked]()) {
          this[_.dispatch]();
        }
        return promise;
      };
      /** incorrect */
      Semaphore.prototype.waitUntilIdle = function (this: HKT<'Semaphore', T0>) {
        let promise: Promise<Semaphore.Release>;
        promise = new Promise.ES6;
        let promises: Promise<void>[] = [];
        this[_.resolveReactions].update(resolve => (
          (function () {
            let promise = new Promise.ES6<void, T.Any>();
            promises.push(promise);
            return release => (
              promise.resolve(),
              resolve(release)
            );
          })()
        ))
        this[_.resolveReactions].enqueue(release => (
          Promise.all(...promises)
            .then(() => promise.resolve(release))
        ));
        if (!this[_.isLocked]()) {
          this[_.dispatch]();
        }
        return promise;
      };
      Semaphore.prototype.pollUntilIdle = function (this: HKT<'Semaphore', T0>, poll) {
        let promise: Promise<Semaphore.Release>;
        promise = new Promise.ES6;
        this[_.resolveReactions].enqueue($.Y(resolve => release => {
          if (this[_.availability] == this[_.concurrency] - 1) {
            promise.resolve(release);
          } else {
            poll(() => resolve(release));
          }
        }));
        if (!this[_.isLocked]()) {
          this[_.dispatch]();
        }
        return promise;
      };

      return Semaphore;
    }
  )
);

let Semaphore = (function (): Semaphore.Class {
  let Semaphore: Semaphore.Class;
  Semaphore = (
    <T0>() => {
      let Semaphore:
        $.Class<HKT<'Semaphore', T0>, [concurrency?: T.Int]> &
        HKT.Static<'Semaphore'> & 
        {hof: Semaphore.HigherOrderFunctions};
      Semaphore = (function (): $.Class<HKT<'Semaphore', T0>, [concurrency?: T.Int]> {
        return 0 ||
        $.applyL(SemaphoreSuper<'Semaphore', T0>())
        ($.applyR(_ => SemaphoreMixin<'Semaphore', T0>()(_)))
        (_ => _);
      })() as typeof Semaphore;
      let cloneSemaphore = () => SemaphoreThunk<T0>();
      cloneSemaphore = () => {
        let NextSemaphore = SemaphoreThunk<T0>();
        let callMethod = NextSemaphore.prototype.Semaphore;
        $.Class.clone(Semaphore, NextSemaphore);
        NextSemaphore.prototype.Semaphore = callMethod;
        NextSemaphore.concurrency = Semaphore.concurrency;
        return NextSemaphore;
      };

      Semaphore.static = Semaphore.prototype.Semaphore.static;
      Semaphore.static.static = Semaphore.static;

      Semaphore.static.ES6 = Semaphore;
      Semaphore.static.clone = cloneSemaphore;
      Semaphore.static.hof = {};
      $.initializeProperties(Semaphore.static, Semaphore);
      return Semaphore;
    }
  ) as Semaphore.Constructor as Semaphore.Class;
  let SemaphoreThunk = Semaphore;
  Semaphore.Super = (
    <Semaphore extends Semaphore.Kind, T0>():
    $.Class<Semaphore.Template.Super<Semaphore, T0>, [concurrency?: T.Int]> =>
    $.applyL
    (new $.Class<Semaphore.Template.Super<Semaphore, T0>, [concurrency?: T.Int]>(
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
  let SemaphoreSuper = Semaphore.Super;
  let Static = Semaphore().static;
  $.initializeProperties(Static, Semaphore, 'ES6', 'clone', 'is', 'hof', 'concurrency');
  return Semaphore;
})();

interface Semaphore<T0 = T.Any> {}
interface Semaphore<T0>
extends
Semaphore.Template<'Semaphore', T0> {}

export {Semaphore, SemaphoreMixin}
export default Semaphore;

import HKT = Semaphore.HKT;
let newSemaphore = (
  <T0>(thisArg: HKT<'Semaphore', T.Any>, concurrency?: T.Int): 
  HKT<'Semaphore', T0> => 
  new (thisArg.constructor/* || Semaphore<T0>()*/)(concurrency)
);

declare module 'lib/data-structure/Promise/Semaphore/impl' {
  namespace Semaphore  {
    interface KindToHKT<T0> {
      'Semaphore T0': Semaphore<T0>;
      'Semaphore': Semaphore<T0>;
    }
  }
}