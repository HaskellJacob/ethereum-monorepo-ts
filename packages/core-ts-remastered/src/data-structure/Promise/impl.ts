import * as T from 'lib/type'
import * as $ from 'lib/$'
import {CallMethod, callMethod} from 'lib/data-structure/common'

interface PromiseInternalKeys {
  readonly Promise: unique symbol;
  readonly resolveReactions: unique symbol;
  readonly rejectReactions: unique symbol;
  readonly status: unique symbol;
  readonly value: unique symbol;
  readonly reason: unique symbol;
}
const PromiseInternalKeys = {
  Promise: Symbol(),
  resolveReactions: Symbol(),
  rejectReactions: Symbol(),
  status: Symbol(),
  value: Symbol(),
  reason: Symbol(),
} as PromiseInternalKeys;
let _ = PromiseInternalKeys;
type _ = typeof _;

/** 
 * T0 = TResolved,
 * T1 = TRejected
 */
declare namespace Promise {
  interface KindToHKT<T0, T1> {}
  type Kind = keyof KindToHKT<T.Any, T.Any>;
  type HKT<Promise extends Promise.Kind, T0, T1> = KindToHKT<T0, T1>[Promise];

  interface Template<
    Promise extends Promise.Kind,
    T0, T1
  > extends
  Promise.Template.Super<Promise, T0, T1>,
  Promise.Template.Mixin<Promise, T0, T1> {}
  namespace Template {
    interface Mixin<
    Promise extends Promise.Kind,
      T0, T1
    > {
      [_.Promise]: true;
      [_.resolveReactions]: Promise.ResolveReaction<T0>[];
      [_.rejectReactions]: Promise.RejectReation<T1>[];
      [_.status]: Promise.Status;
      /** undefined when status is pending */
      [_.value]: T0;
      /** undefined when status is pending */
      [_.reason]: T1;
      Promise: (
        CallMethod<
          <TKey extends keyof Mixin<Promise, T0, T1>>(key: TKey) => Mixin<Promise, T0, T1>[TKey],
          <TInternalKey extends keyof (typeof _)>(key: TInternalKey) => Mixin<Promise, T0, T1>[(typeof _)[TInternalKey]]
        > &
        {static: HKT.Static<Promise, T0, T1>}
      );
      constructor: $.Class<HKT<Promise, T0, T1>>;
      /** abstract */
      new: <T0, T1>(execute?: HKT.Execute<Promise, T0, T1>) => HKT<Promise, T0, T1>;
      newPromise: <T0, T1>(execute?: HKT.Execute<Promise, T0, T1>) => HKT<Promise, T0, T1>;
      clone: () => HKT<Promise, T0, T1>;

      resolve: HKT.Resolve<Promise, T0, T1>;
      reject: Promise.Reject<T1>;
      then: 
        <T2 = T0, T3 = never, T4 = never, T5 = T1>(
          onResolve?: (value: T0) => HKT.Optional<Promise, T2, T3>,
          onReject?: (reason: T1) => HKT.Optional<Promise, T4, T5>
        ) =>
        HKT<Promise, T2 | T4, T3 | T5>;
      catch:
        <T2 = T0, T3 = T1>(
          onReject?: (reason: T1) => HKT.Optional<Promise, T2, T3>
        ) =>
        HKT<Promise, T2, T3>;
    }

    interface Super<
      Promise extends Promise.Kind,
      T0, T1
    > {
      ctorArgs: () => [execute?: HKT.Execute<Promise, T0, T1>];
    }
  }

  namespace HKT {
    interface Static<
      Promise extends Promise.Kind,
      T0 = T.Any, T1 = T.Any
    > {
      static: Static<Promise, T0, T1>;
      ES6: HKT.Static<Promise, T0, T1> & {
        new <T0, T1 = T.Any>(execute?: HKT.Execute<Promise, T0, T1>): HKT<Promise, T0, T1>;
        <T0, T1>(execute?: HKT.Execute<Promise, T0, T1>): void;
      };
      clone: () => (
        $.Class<HKT<Promise, T0, T1>, [execute?: HKT.Execute<Promise, T0, T1>]> &
        HKT.Static<Promise, T0, T1>
      );
      is: (target: T.Any) => target is HKT<Promise, T.Any, T.Any>;
      hof: Promise.HigherOrderFunctions;

      resolve: <T0 = void, T1 = never>(value?: HKT.Optional<Promise, T0, T1>) => HKT<Promise, T0, T1>;
      reject: <T1>(reason: T1) => HKT<Promise, never, T1>;
      await: 
        (execute: (resolve: HKT.Resolve<Promise, void, never>) => void) =>
        HKT<Promise, void, never>;
      all:
        <TOptionals extends HKT.Optional<T.Any, T.Any>[]>(...optionals: TOptionals) =>
        HKT<Promise,
          {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>},
          {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}[T.Int]
        >;
      race:
        <TOptionals extends HKT.Optional<T.Any, T.Any>[]>(...optionals: TOptionals) =>
        HKT<Promise,
          {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>}[T.Int],
          {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}[T.Int]
        >;
      any:
        <TOptionals extends HKT.Optional<T.Any, T.Any>[]>(...optionals: TOptionals) =>
        HKT<Promise,
          {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>}[T.Int],
          {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}
        >;
    }
    interface Constructor<
      Promise extends Promise.Kind
    > extends HKT.Static<Promise> {
      <T0, T1>(): 
      $.Class<HKT<Promise, T0, T1>, [execute?: HKT.Execute<Promise, T0, T1>]> &
      HKT.Static<Promise, T0, T1>
    }
  }

  interface HigherOrderFunctions {

  }
  interface Static extends HKT.Static<'Promise'> {}
  interface Constructor extends HKT.Constructor<'Promise'> {}
  interface Class extends Constructor {
    Super: 
      <Promise extends Promise.Kind, T0, T1>() => 
      $.Class<Promise.Template.Super<Promise, T0, T1>, [execute?: HKT.Execute<Promise, T0, T1>]>;
  }

  namespace HKT {
    type TResolved<Promise extends Promise.Kind, TOptional> = 
      TOptional extends HKT<Promise, infer TResolved, T.Any> ? TResolved : never;
    type TRejected<Promise extends Promise.Kind, TOptional> = 
      TOptional extends HKT<Promise, T.Any, infer TRejected> ? TRejected : never;
    type Optional<
      Promise extends Promise.Kind, 
      T0, T1 = unknown
    > = T0 | HKT<Promise, T0, T1>;
    namespace Optional {
      type TResolved<Promise extends Promise.Kind, TOptional> = 
        TOptional extends HKT.Optional<Promise, infer TResolved, T.Any> ? TResolved : never;
      type TRejected<Promise extends Promise.Kind, TOptional> =
        {
          0: never;
          1: HKT.TRejected<Promise, TOptional>;
        }[T.Any.Extend<TOptional, HKT<Promise, T.Any, T.Any>>];
    }
    interface Resolve<
      Promise extends Promise.Kind, 
      T0, T1
    > {
      (value: HKT.Optional<Promise, T0, T1>): void;
    }
    interface Execute<
      Promise extends Promise.Kind, 
      T0, T1
    > {
      (resolve: HKT.Resolve<Promise, T0, T1>, reject: Promise.Reject<T1>): void;
    }
  }
  type Status = 'pending' | 'resolved' | 'rejected';
  interface Reject<T1> {
    (reason: T1): void;
  }
  interface ResolveReaction<T0> {
    (value: T0): void;
  }
  interface RejectReation<T1> {
    (reason: T1): void;
  }
  type Optional<T0, T1> = HKT.Optional<'Promise', T0, T1>;
  interface Resolve<T0, T1> extends HKT.Resolve<'Promise', T0, T1> {}
  interface Execute<T0, T1> extends HKT.Execute<'Promise', T0, T1> {}
}

let PromiseMixin = (
  <Promise extends Promise.Kind, T0, T1>() =>
  new $.Mixin<Promise.Template.Mixin<Promise, T0, T1>, Promise.Template.Super<Promise, T0, T1>>(
    new $.Class(function (this) {
      this[_.Promise] = true;
      this[_.status] = 'pending';
      this[_.resolveReactions] = [];
      this[_.rejectReactions] = [];
      this[_.value] = $.placeholder();
      this[_.reason] = $.placeholder();
      this.resolve = new $.Function(this.resolve).bind(this);
      this.resolve = $.memoizeEffect(this.resolve);
      this.reject = new $.Function(this.reject).bind(this);
      this.reject = $.memoizeEffect(this.reject);
      let [execute = () => {}] = this.ctorArgs();
      try {
        execute(this.resolve, this.reject);
      } catch (err: unknown) {
        this.reject(err as T1);
      }
    }),
    Promise => {
      Promise.prototype.Promise = callMethod(Promise, _) as typeof Promise['prototype']['Promise'];

      let Static = Promise.prototype.Promise.static;
      Static = Promise.prototype.Promise.static = {} as typeof Static;

      Static.is = (
        (target): 
        target is HKT<Promise, T.Any, T.Any> => 
        target !== undefined && target !== null && target[_.Promise] === true
      );
      let isPromise = Static.is as HKT.Static<'Promise', T0, T1>['is'];
      Static.resolve = (
        <T2 = void, T3 = never>(value: HKT.Optional<Promise, T2, T3> = undefined as void | T2 as T2):
        HKT<Promise, T2, T3> => {
          let optional = value as HKT.Optional<'Promise', T2, T3>;
          if (isPromise(optional)) {
            return 0 ||
            optional as HKT<Promise, T2, T3>;
          }
          return 0 ||
          new (Static.ES6)<T2, T3>(resolve => resolve(value));
        }
      );
      Static.reject = (
        reason =>
        new (Static.ES6)((_, reject) => reject(reason))
      );
      Static.await = (
        execute =>
        new (Static.ES6)(execute)
      );
      Static.all = (
        <TOptionals extends HKT.Optional<T.Any, T.Any>[]>(...optionals: TOptionals):
        HKT<Promise,
          {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>},
          {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}[T.Int]
        > => {
          let next = new (Static.ES6) as (
            HKT<'Promise',
              {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>},
              {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}[T.Int]
            >
          );
          let i = 0, n = optionals.length;
          let values: {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>} = $.placeholder([]);
          values.length = n;
          if (n == 0) {
            next.resolve(values);
          } else {
            optionals.forEach((optional, iOptional) => {
              (Static.resolve(optional) as HKT<'Promise', T.Any, never>)
                .then(
                  value => {
                    values[iOptional] = value;
                    if (!((++i) ^ n)) {
                      next.resolve(values);
                    }
                  },
                  next.reject
                );
            });
          }
          return 0 ||
          next as (
            HKT<Promise,
              {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>},
              {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}[T.Int]
            >
          );
        }
      );
      Static.race = (
        <TOptionals extends HKT.Optional<T.Any, T.Any>[]>(...optionals: TOptionals):
        HKT<Promise,
          {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>}[T.Int],
          {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}[T.Int]
        > => {
          let next = new (Static.ES6) as (
            HKT<'Promise',
              {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>}[T.Int],
              {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}[T.Int]
            >
          );
          if (optionals.length != 0) {
            optionals.forEach(optional => {
              (Static.resolve(optional) as HKT<'Promise', T.Any, never>)
                .then(
                  next.resolve,
                  next.reject
                );
            });
          }
          return 0 ||
          next as (
            HKT<Promise,
              {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>}[T.Int],
              {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}[T.Int]
            >
          );
        }
      );
      Static.any = (
        <TOptionals extends HKT.Optional<T.Any, T.Any>[]>(...optionals: TOptionals):
        HKT<Promise,
          {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>}[T.Int],
          {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}
        > => {
          let next = new (Static.ES6) as (
            HKT<'Promise',
              {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>}[T.Int],
              {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}
            >
          );
          let reasons: {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>} = $.placeholder([]);
          let i = 0, n = optionals.length;
          if (n == 0) {
            next.reject(reasons);
          } else {
            reasons.length = n;
            optionals.forEach((optional, iOptional) => {
              (Static.resolve(optional) as HKT<'Promise', T.Any, never>)
                .then(
                  next.resolve,
                  reason => {
                    reasons[iOptional] = reason;
                    if (!((++i) ^ n)) {
                      next.reject(reasons);
                    }
                  }
                );
            });
          }
          return 0 ||
          next as (
            HKT<Promise,
              {[K in keyof TOptionals]: HKT.Optional.TResolved<Promise, TOptionals[K]>}[T.Int],
              {[K in keyof TOptionals]: HKT.Optional.TRejected<Promise, TOptionals[K]>}
            >
          );
        }
      );

      Promise.prototype.resolve = function (this: HKT<'Promise', T0, T1>, ...args) {
        let [value] = args as [HKT.Optional<'Promise', T0, T1>];
        let onResolve = (
          (value: T0):
          void => {
            this[_.resolveReactions].forEach(reaction => reaction(value));
            this[_.status] = 'resolved';
            this[_.value] = value;
          }
        );
        queueMicrotask(() => {
          if (this[_.status] === 'pending') {
            if (isPromise(value)) {
              value.then(
                onResolve,
                () => {}
              );
            } else {
              onResolve(value);
            }
          }
        });
      };
      Promise.prototype.reject = function (this: HKT<'Promise', T0, T1>, reason) {
        let onReject = (
          (reason: T1):
          void => {
            this[_.rejectReactions].forEach(reaction => reaction(reason));
            this[_.status] = 'rejected';
            this[_.reason] = reason;
          }
        );
        queueMicrotask(() => {
          if (this[_.status] === 'pending') {
            let {[_.rejectReactions]: rejectReactions} = this;
            if (rejectReactions.length == 0) {
              //rejectReactions.push(reason => {throw reason});
              rejectReactions.push(reason => {
                console.error('An unhandled promise is encountered.');
                console.error(reason);
              });
            }
            onReject(reason);
          }
        });
      };
      Promise.prototype.new = function <T2, T3>(this: HKT<'Promise', T0, T1>, execute?: HKT.Execute<Promise, T2, T3>) {
        return newPromise(this, execute as HKT.Execute<'Promise', T2, T3>) as HKT<Promise, T2, T3>;
      };
      Promise.prototype.newPromise = function <T2, T3>(this: HKT<'Promise', T0, T1>, execute?: HKT.Execute<Promise, T2, T3>) {
        return this.new(execute as HKT.Execute<'Promise', T2, T3>) as HKT<Promise, T2, T3>;
      };
      Promise.prototype.then = function <T2 = T0, T3 = never, T4 = never, T5 = T1>(
        this: HKT<'Promise', T0, T1>,
        onResolve: (value: T0) => HKT.Optional<Promise, T2, T3> = (_): T2  => _ as T0 & T2,
        onReject: (reason: T1) => HKT.Optional<Promise, T4, T5> = (_): HKT.Optional<Promise, T4, T5> => {throw _}
      ) {
        let next = this.newPromise<T2 | T4, T3 | T5>();
        let resolveReaction: Promise.ResolveReaction<T0>;
        resolveReaction = (
          value =>
          $.tryCatch(
            () => onResolve(value) as HKT.Optional<'Promise', T2, T3>,
            value => {
              if (isPromise(value)) {
                value.then(next.resolve, next.reject);
              } else {
                next.resolve(value);
              }
            },
            (err: unknown) => {
              next.reject(err as T3);
            }
          )
        );
        let rejectReaction: Promise.RejectReation<T1>;
        rejectReaction = (
          reason =>
          $.tryCatch(
            () => onReject(reason) as HKT.Optional<'Promise', T4, T5>,
            value => {
              if (isPromise(value)) {
                value.then(next.resolve, next.reject);
              } else {
                next.resolve(value);
              }
            },
            (err: unknown) => {
              next.reject(err as T5);
            }
          )
        );
        let {[_.status]: status} = this;
        if (status === 'pending') {
          this[_.resolveReactions].push(resolveReaction);
          this[_.rejectReactions].push(rejectReaction);
        } else if (status === 'resolved') {
          resolveReaction(this[_.value]!);
        } else if (status === 'rejected') {
          rejectReaction(this[_.reason]!);
        }
        return 0 ||
        next as HKT<Promise, T2 | T4, T3 | T5>;
      }
      Promise.prototype.catch = 
        function <T2 = T0, T3 = T1>(
          this: HKT<'Promise', T0, T1>, 
          ...args: [onReject?: (reason: T1) => HKT.Optional<Promise, T2, T3>]) {
          let [onReject] = args as [onReject?: (reason: T1) => HKT.Optional<'Promise', T2, T3>];
          return 0 ||
          this.then(undefined, onReject) as HKT<'Promise', T2, T3> as HKT<Promise, T2, T3>;
        };
      return Promise;
    } 
  )
);

let Promise = (function (): Promise.Class {
  let Promise: Promise.Class;
  Promise = (
    <T0, T1>() => {
      let Promise: 
        $.Class<HKT<'Promise', T0, T1>, [execute?: HKT.Execute<'Promise', T0, T1>]> &
        HKT.Static<'Promise'> & 
        {hof: Promise.HigherOrderFunctions};
      Promise = (function () {
        let Promise: $.Class<HKT<'Promise', T0, T1>, [execute?: HKT.Execute<'Promise', T0, T1>]>;
        Promise = (
          $.applyL(PromiseSuper<'Promise', T0, T1>())
          ($.applyR(_ => PromiseMixin<'Promise', T0, T1>()(_)))
          (_ => _)
        );
        return Promise;
      })() as typeof Promise;

      let clonePromise = () => {
        let NextPromise = PromiseThunk<T0, T1>();
        let callMethod = NextPromise.prototype.Promise;
        $.Class.clone(Promise, NextPromise);
        NextPromise.prototype.Promise = callMethod;
        return NextPromise;
      };

      Promise.static = Promise.prototype.Promise.static;
      Promise.static.static = Promise.static;

      Promise.static.ES6 = Promise as typeof Promise['ES6'];
      Promise.static.clone = clonePromise;

      $.initializeProperties(Promise.static, Promise);
      return Promise;
    }
  ) as Promise.Constructor as Promise.Class;
  let PromiseThunk = Promise;
  Promise.Super = (
    <Promise extends Promise.Kind, T0, T1>():
    $.Class<Promise.Template.Super<Promise, T0, T1>, [execute?: HKT.Execute<Promise, T0, T1>]> =>
    $.applyL
    (new $.Class<Promise.Template.Super<Promise, T0, T1>, [execute?: HKT.Execute<Promise, T0, T1>]>(
      function (this, execute) {
        this.ctorArgs = () => [execute];
      }
    ))
    ($.applyR(PromiseSuper => {
      PromiseSuper.prototype.ctorArgs = () => {throw new ReferenceError};
      return PromiseSuper;
    }))
    (_ => _)
  );
  let PromiseSuper = Promise.Super;
  let Static = Promise().static;
  Object.assign(Promise, Static);
  return Promise;
})();

interface Promise<
  T0 = T.Any,
  T1 = T.Any
> {}
interface Promise<T0, T1>
extends
Promise.Template<'Promise', T0, T1> {}

let newPromise = (
  <T0, T1>(thisArg: HKT<'Promise', T.Any, T.Any>, execute?: HKT.Execute<'Promise', T0, T1>): 
  HKT<'Promise', T0, T1> => 
  new (thisArg.constructor/* || Promise<T0, T1>()*/)(execute)
);
/*let {
  hof,
  is: isPromise
} = Promise;*/

export {Promise, PromiseMixin}
export default Promise;

import HKT = Promise.HKT;

declare module 'lib/data-structure/Promise/impl' {
  namespace Promise  {
    interface KindToHKT<T0, T1> {
      'Promise T0 T1': Promise<T0, T1>;
      'Promise T1 T0': Promise<T1, T0>;
      'Promise': Promise<T0, T1>;
      '_': {a:1};
    }
  }
}