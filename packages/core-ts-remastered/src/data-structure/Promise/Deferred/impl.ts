import * as T from 'lib/type'
import * as $ from 'lib/$'
import {CallMethod, callMethod} from 'lib/data-structure/common'
import {Promise} from 'lib/data-structure/Promise/impl'

interface DeferredInternalKeys {
  readonly Deferred: unique symbol;
}
const DeferredInternalKeys = {
  Deferred: Symbol(),
} as DeferredInternalKeys;
let _ = DeferredInternalKeys;
type _ = typeof _;

declare namespace Deferred {
  interface KindToHKT<T0> {}
  type Kind = keyof KindToHKT<T.Any>;
  type HKT<Deferred extends Deferred.Kind, T0> = KindToHKT<T0>[Deferred];

  interface Template<
    Deferred extends Deferred.Kind,
    T0
  > extends
  Deferred.Template.Super<Deferred, T0>,
  Deferred.Template.Mixin<Deferred, T0> {}

  namespace Template {
    interface Mixin<
      Deferred extends Deferred.Kind,
      T0
    > {
      [_.Deferred]: true;
      Deferred: 
        CallMethod<
          <TKey extends keyof Mixin<Deferred, T0>>(key: TKey) => Mixin<Deferred, T0>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Deferred, T0>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<Deferred, T0>};
      constructor: $.Class<HKT<Deferred, T0>>;
      newDeferred: () => HKT<Deferred, T0>;
      /** overridden */
      new: () => HKT<Deferred, T0>;
      clone: () => HKT<Deferred, T0>;

      promise: Promise<T0, T.Any>;
      resolve: Promise.Resolve<T0, T.Any>;
      reject: Promise.Reject<T.Any>;
    }
    interface Super<
      Deferred extends Deferred.Kind,
      T0
    > {
      ctorArgs: () => [];
    }
  }
  
  namespace HKT {
    interface Static<
      Deferred extends Deferred.Kind,
      T0 = T.Any
    > {
      static: HKT.Static<Deferred, T0>;
      ES6: HKT.Static<Deferred, T0> & {
        new <T0>(): HKT<Deferred, T0>;
        (): void;
      };
      clone: () => Static<Deferred, T0>['ES6'];
      is: (target: T.Any) => target is HKT<Deferred, T.Any>;
      hof: Deferred.HigherOrderFunctions;
    }
    interface Constructor<
      Deferred extends Deferred.Kind
    > extends HKT.Static<Deferred> {
      <T0>(): 
      $.Class<HKT<Deferred, T0>, []> &
      HKT.Static<Deferred, T0>;
    }
  }
  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'Deferred'> {}
  interface Constructor extends HKT.Constructor<'Deferred'> {}
  interface Class extends Constructor {
    Super: 
      <Deferred extends Deferred.Kind, T0>() => 
      $.Class<Deferred.Template.Super<Deferred, T0>, []>;
  }
}

let DeferredMixin = (
  <Deferred extends Deferred.Kind, T0>() =>
  new $.Mixin<Deferred.Template.Mixin<Deferred, T0>, Deferred.Template.Super<Deferred, T0>>(
    new $.Class(function (this) {
      this[_.Deferred] = true;
      this.promise = new (Promise.ES6)((resolve, reject) => {
        this.resolve = resolve;
        this.reject = reject;
      });
    }),
    Deferred => {
      Deferred.prototype.Deferred = callMethod(Deferred, _) as typeof Deferred['prototype']['Deferred'];

      let Static = Deferred.prototype.Deferred.static;
      Static = Deferred.prototype.Deferred.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<Deferred, T.Any> => 
        target !== undefined && target !== null && target[_.Deferred] === true
      );

      Deferred.prototype.new = function(this: HKT<'Deferred', T0>) {
        return newDeferred(this) as HKT<Deferred, T0>;
      };
      Deferred.prototype.newDeferred = function (this: HKT<'Deferred', T0>) {
        let Static = this.Deferred.static;
        return this.new() as HKT<Deferred, T0>;
      };
      
      return Deferred;
    }
  )
);

let Deferred = (function (): Deferred.Class {
  let Deferred: Deferred.Class;
  Deferred = (
    <T0>() => {
      let Deferred:
        $.Class<HKT<'Deferred', T0>, []> &
        HKT.Static<'Deferred'> & 
        {hof: Deferred.HigherOrderFunctions};
      Deferred = (function (): $.Class<HKT<'Deferred', T0>, []> {
        return 0 ||
        $.applyL(DeferredSuper<'Deferred', T0>())
        ($.applyR(_ => DeferredMixin<'Deferred', T0>()(_)))
        (_ => _);
      })() as typeof Deferred;
      let cloneDeferred = () => DeferredThunk<T0>();
      cloneDeferred = () => {
        let NextDeferred = DeferredThunk<T0>();
        let callMethod = NextDeferred.prototype.Deferred;
        $.Class.clone(Deferred, NextDeferred);
        NextDeferred.prototype.Deferred = callMethod;
        return NextDeferred;
      };
      Deferred.static = Deferred.prototype.Deferred.static;
      Deferred.static.static = Deferred.static;
      /*
      Deferred.ES6 = Deferred.prototype.Deferred.static.ES6 = (function () {
        interface ES6<T0> extends HKT<'Deferred', T0> {}
        class ES6<T0> {
          constructor() {
            new $.Function(Deferred).call(this);
          }
        }
        ES6.prototype = Object.create(Deferred.prototype);
        return ES6 as typeof Deferred['ES6'];
      })();
      */
      Deferred.static.ES6 = Deferred as typeof Deferred['ES6'];
      Deferred.static.clone = cloneDeferred as typeof Deferred['clone'];
      Deferred.static.hof = {};
      $.initializeProperties(Deferred.static, Deferred);
      return Deferred;
    }
  ) as Deferred.Constructor as Deferred.Class;
  let DeferredThunk = Deferred;
  Deferred.Super = (
    <Deferred extends Deferred.Kind, T0>():
    $.Class<Deferred.Template.Super<Deferred, T0>, []> =>
    $.applyL
    (new $.Class<Deferred.Template.Super<Deferred, T0>, []>(
      function (this) {
        this.ctorArgs = () => [];
      }
    ))
    ($.applyR(Super => {
      Super.prototype.ctorArgs = () => {throw new ReferenceError};
      return Super;
    }))
    (_ => _)
  );
  let DeferredSuper = Deferred.Super;
  
  let Static = Deferred().static;
  $.initializeProperties(Static, Deferred, 'ES6', 'clone', 'is', 'hof');
  
  return Deferred;
})();

interface Deferred<T0 = T.Any> {}
interface Deferred<T0>
extends
Deferred.Template<'Deferred', T0> {}

export {Deferred, DeferredMixin}
export default Deferred;

import HKT = Deferred.HKT;
let newDeferred = (
  <T0>(thisArg: HKT<'Deferred', T.Any>): 
  HKT<'Deferred', T0> => 
  new (thisArg.constructor/* || Deferred<T0>()*/)()
);

declare module 'lib/data-structure/Promise/Deferred/impl' {
  namespace Deferred  {
    interface KindToHKT<T0> {
      'Deferred T0': Deferred<T0>;
      'Deferred': Deferred<T0>;
    }
  }
}