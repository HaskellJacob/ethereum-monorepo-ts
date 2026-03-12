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
import {$Fluent_1, $Fluent_1_Mixin} from 'lib/primitive/Fluent/impl'
import {StrictWeakOrdering} from 'lib/ordering'
import {Array} from 'lib/primitive/ArrayProxy'

interface $PromiseSymbols {
  readonly Promise: unique symbol;
  readonly TResolved: unique symbol;
  readonly TRejected: unique symbol;
  readonly resolveReactions: unique symbol;
  readonly rejectReactions: unique symbol;
  readonly status: unique symbol;
  readonly value: unique symbol;
  readonly reason: unique symbol;
}
const $PromiseSymbols = {
  Promise: Symbol('Promise TResolved TRejected'),
  TResolved: Symbol('TResolved'),
  TRejected: Symbol('TRejected'),
  resolveReactions: Symbol('resolveReactions'),
  rejectReactions: Symbol('rejectReactions'),
  status: Symbol('status'),
  value: Symbol('value'),
  reason: Symbol('reason'),
} as $PromiseSymbols;
let _ = $PromiseSymbols;

declare module 'lib/primitive/Promise/impl' {
  namespace $Promise {
    interface KindToHKT<T0, T1> {
      'Promise': $Promise<T0, T1>;
      'Promise T0 T1': $Promise<T0, T1>;
    }
  }
}
declare namespace $Promise {
  interface KindToHKT<T0, T1> {}
  type Kind = keyof KindToHKT<T.Any, T.Any>;
  type HKT<Promise extends $Promise.Kind, T0, T1> = KindToHKT<T0, T1>[Promise];

  interface Template<
    Promise extends $Promise.Kind,
    T0,
    T1
  > {
    [_.Promise]: true;
    [_.TResolved]: T0;
    [_.TRejected]: T1;
    [_.resolveReactions]: Array<T.Fn<[value: T0], void>>;
    [_.rejectReactions]: Array<T.Fn<[reason: T1], void>>;
    [_.status]: $Promise.Status;
    [_.value]: T0;
    [_.reason]: T1;
    resolve: $Promise.Resolve.Template<Promise, T0, T1>;
    reject: $Promise.Reject.Template<Promise, T1>;
    then: 
      <T2 = T0, T3 = never, T4 = never, T5 = T1>(
      onResolve?: (value: T0) => $Promise.Maybe.Template<Promise, T2, T3>,
      onReject?: (reason: T1) => $Promise.Maybe.Template<Promise, T4, T5>) =>
      HKT<Promise, T2 | T4, T3 | T5>;
    catch: 
      <T2 = never, T3 = T1>(
      onReject?: (reason: T1) => $Promise.Maybe.Template<Promise, T2, T3>) => 
      HKT<Promise, T0 | T2, T3>;
  }

  namespace Super {
    interface Template<
      Promise extends $Promise.Kind, 
      T0,
      T1
    > {
      executor: $Promise.Executor.Template<Promise, T0, T1>;
      new$Promise: <T0, T1>(executor?: $Promise.Executor.Template<Promise, T0, T1>) => HKT<Promise, T0, T1>
    }
  }

  namespace Sub {
    interface Template<
      Promise extends $Promise.Kind, 
      T0,
      T1
    >
    extends
    $Promise.Super.Template<Promise, T0, T1>,
    $Promise.Template<Promise, T0, T1> {
    }
  }

  type Status = 'pending' | 'resolved' | 'rejected';
  
  type TResolved<TPromise> = TPromise extends $Promise<infer TResolved, T.Any> ? TResolved : never;
  type TRejected<TPromise> = TPromise extends $Promise<T.Any, infer TRejected> ? TRejected : never;

  namespace Maybe {
    type Template<Promise extends $Promise.Kind, T0, T1> = HKT<Promise, T0, T1> | T0;
    type TResolved<TPromise> = (
      TPromise extends $Promise<infer T0, T.Any> ?
      T0 :
      TPromise
    );
    type TRejected<TPromise> = (
      TPromise extends $Promise<T.Any, infer T1> ?
      T1 :
      never
    );
  }
  type Maybe<T0 = T.Any, T1 = T.Any> = $Promise.Maybe.Template<'Promise', T0, T1>;

  type Resolve<T0, T1> = $Promise.Resolve.Template<'Promise', T0, T1>;
  namespace Resolve {
    type Template<
      Promise extends $Promise.Kind,
      T0, 
      T1
    > = (value: $Promise.Maybe.Template<Promise, T0, T1>) => void;
  }
  type Reject<T1> = $Promise.Reject.Template<'Promise', T1>;
  namespace Reject {
    type Template<
      Promise extends $Promise.Kind,
      T1
    > = (reason: T1) => void;
  }

  type Executor<T0, T1> = $Promise.Executor.Template<'Promise', T0, T1>
  namespace Executor {
    interface Template<
      Promise extends $Promise.Kind,
      T0, 
      T1
    > {
      (resolve: $Promise.Resolve.Template<Promise, T0, T1>, reject: $Promise.Reject.Template<Promise, T1>): void;
    }
  }

  interface Static {
    Super: 
      <Promise extends $Promise.Kind, T0, T1>() => 
      $Class<$Promise.Super.Template<Promise, T0, T1>, [executor: $Promise.Executor.Template<Promise, T0, T1>]>;
    is: (target: T.Any) => target is $Promise;
    resolve: <T0 = void, T1 = never>(value?: $Promise.Maybe<T0, T1>) => $Promise<T0, T1>;
    reject: <T1>(reason: T1) => $Promise<never, T1>;
    await: (ms: T.Int) => $Promise<void, never>;
    all: (
      <TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => 
      $Promise<
        {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>},
        {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>}[T.Int]
      >
    );
    race: (
      <TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => 
      $Promise<
        {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>}[T.Int],
        {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>}[T.Int]
      >
    );
    any: (
      <TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => 
      $Promise<
        {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>}[T.Int],
        {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>}
      >
    );
  }
}
let $Promise = (function () {
  let $Promise = (
    <T0, T1>(): $Class<$Promise<T0, T1>, [executor?: $Promise.Executor<T0, T1>]> =>
    $applyL($PromiseSuper<'Promise', T0, T1>())
    ($applyR(_ => $PromiseMixin<'Promise', T0, T1>()(_)))
    (_ => _)
  );
  let $PromiseSuper = (
    <Promise extends $Promise.Kind, T0, T1>(): $Class<$Promise.Super.Template<Promise, T0, T1>, [executor: $Promise.Executor.Template<Promise, T0, T1>]> =>
    $applyL(new $Class<$Promise.Super.Template<Promise, T0, T1>, [executor?: $Promise.Executor.Template<Promise, T0, T1>]>(
      function (this, executor = () => {}) {
        this.executor = executor;
      }
    ))
    ($applyR($PromiseSuper => {
      $PromiseSuper.prototype.new$Promise = <T0, T1>(executor?: $Promise.Executor.Template<Promise, T0, T1>) => (
        new ($Promise<T0, T1>())(executor as $Promise.Executor<T0, T1>)
      );
      return $PromiseSuper;
    }))
    (_ => _)
  );
  let is$Promise: $Promise.Static['is'];
  is$Promise = (target): target is $Promise => (
    target !== undefined && target !== null && !!target[_.Promise]
  );
  let resolve: $Promise.Static['resolve'];
  resolve = <T0 = void, T1 = never>(value?: $Promise.Maybe<T0, T1>) => {
    if (value === undefined) {
      return new ($Promise<T0 | void, T1 | never>())(resolve => resolve(value)) as $Promise<T0, T1>
    } else if (is$Promise(value)) {
      return value;
    }
    return new ($Promise<T0, T1>())((resolve) => resolve(value));
  };
  let reject: $Promise.Static['reject'];
  reject = <T1>(reason: T1) => (
    new ($Promise<never, T1>())((_, reject) => reject(reason))
  );
  let await: $Promise.Static['await'];
  await = ms => (
    new ($Promise<void, never>())(resolve => {
      setTimeout(resolve, ms);
    })
  );
  let all: $Promise.Static['all'];
  all = <TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => {
    let nextPromise = new ($Promise<
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>},
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>}[number]
    >());
    let i = 0, n = promiseMaybes.length;
    let values: {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>} = $placeholder([]);
    values.length = n;
    if (n == 0) {
      nextPromise.resolve(values);
    } else {
      new Array(promiseMaybes).forEach((promiseMaybe, iPromiseAble) => {
        Promise.resolve(promiseMaybe).then(
          value => {
            values[iPromiseAble] = value;
            if (!((++i) ^ n)) {
              nextPromise.resolve(values);
            }
          },
          nextPromise.reject
        );
      });
    }
    return nextPromise;
  };
  all = <TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => {
    let nextPromise = new ($Promise<
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>},
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>}[number]
    >());
    let n = promiseMaybes.length;
    let values: {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>} = $placeholder([]);
    values.length = n;
    if (n == 0) {
      nextPromise.resolve(values);
    } else {
      new Array(promiseMaybes).reduceL<$Promise<void, never>>(
        Promise.resolve(),
        (promise, promiseMaybe, iPromiseMaybe) => {
          promiseMaybe = resolve(promiseMaybe).then(
            value => {values[iPromiseMaybe] = value},
            nextPromise.reject
          );
          return promise.then(() => promiseMaybe).then(() => {});
        }
      )
        .then(
          () => nextPromise.resolve(values),
          () => {}
        );
    }
    return nextPromise;
  };
  let race: $Promise.Static['race'];
  race = <TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => {
    let nextPromise = new ($Promise<
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>}[T.Int],
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>}[T.Int]
    >());
    if (promiseMaybes.length != 0) {
      new Array(promiseMaybes).forEach(promiseMaybe => {
        Promise.resolve(promiseMaybe).then(
          nextPromise.resolve,
          nextPromise.reject
        );
      });
    }
    return nextPromise;
  };
  let any: $Promise.Static['any'];
  any = <TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => {
    let nextPromise = new ($Promise<
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>}[T.Int],
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>}
    >());
    let reasons: {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>} = $placeholder([]);
    let i = 0, n = promiseMaybes.length;
    if (n == 0) {
      nextPromise.reject(reasons);
    } else {
      new Array(promiseMaybes).forEach((promiseMaybe, iPromiseMaybe) => {
        Promise.resolve(promiseMaybe).then(
          nextPromise.resolve,
          reason => {
            reasons[iPromiseMaybe] = reason;
            if (!((++i) ^ n)) {
              nextPromise.reject(reasons);
            }
          }
        );
      });
    }
    return nextPromise;
  };
  return TP.Object.assign($Promise, $create<$Promise.Static>({
    Super: $PromiseSuper,
    is: is$Promise,
    resolve,
    reject,
    await,
    all,
    race,
    any,
  }));
})();
interface $Promise<T0 = T.Any, T1 = T.Any>
extends
$Promise.Sub.Template<'Promise', T0, T1> {}

let $PromiseMixin = (
  <Promise extends $Promise.Kind, T0, T1>() =>
  new $Mixin<$Promise.Template<Promise, T0, T1>, $Promise.Super.Template<Promise, T0, T1>>(
    new $Class(function (this) {
      this[_.Promise] = true;
      this[_.resolveReactions] = new Array();
      this[_.rejectReactions] = new Array();
      this[_.status] = 'pending';
      this[_.value] = $placeholder();
      this[_.reason] = $placeholder();
      this.resolve = value => queueMicrotask(() => {
        if (this[_.status] !== 'pending') {
          return;
        }
        if ($Promise.is(value)) {
          value.then(
            value => {
              this[_.resolveReactions].forEach(reaction => reaction(value));
              this[_.status] = 'resolved';
              this[_.value] = value;
            }, 
            () => {}
          );
        } else {
          this[_.resolveReactions].forEach(reaction => reaction(value));
          this[_.status] = 'resolved';
          this[_.value] = value;
        }
      });
      this.reject = reason => queueMicrotask(() => {
        if (this[_.status] !== 'pending') {
          return;
        }
        let rejectReactions = this[_.rejectReactions];
        if (rejectReactions.length == 0) {
          //rejectReactions.push(reason => {throw reason});
          rejectReactions.push(reason => {
            console.error('An unhandled promise is encountered.');
            console.error(reason);
          });
        }
        rejectReactions.forEach(reaction => reaction(reason));
        this[_.status] = 'rejected';
        this[_.reason] = reason;
      });
      try {
        this.executor(this.resolve, this.reject);
      } catch (reason) {
        this.reject(reason);
      }
    }),
    $Promise => {
      $Promise.prototype.then = function <T2 = T0, T3 = never, T4 = never, T5 = T1>(
        this: $Promise<T0, T1>, 
        onResolve: (value: T0) => $Promise.Maybe.Template<Promise, T2, T3> = _ => _ as T2 | T0 as T2, 
        onReject: (reason: T1) => $Promise.Maybe.Template<Promise, T4, T5> = _ => {throw _}
      ) {
        let nextPromise = this.new$Promise<T2 | T4, T3 | T5>();
        let resolveReaction: T.Fn<[value: T0], void>;
        let rejectReaction: T.Fn<[reason: T1], void>;
        resolveReaction = value => $tryCatch(
          () => onResolve(value),
          promiseMaybe => {
            if (Promise.is(promiseMaybe)) {
              promiseMaybe.then(nextPromise.resolve, nextPromise.reject);
            } else {
              nextPromise.resolve(promiseMaybe);
            }
          },
          (reason: T3) => {
            nextPromise.reject(reason);
          }
        );
        rejectReaction = reason => $tryCatch(
          () => onReject(reason),
          promiseMaybe => {
            if (Promise.is(promiseMaybe)) {
              promiseMaybe.then(nextPromise.resolve, nextPromise.reject);
            } else {
              nextPromise.resolve(promiseMaybe);
            }
          },
          (reason: T5) => {
            nextPromise.reject(reason);
          }
        );
        let status = this[_.status];
        if (status === 'pending') {
          this[_.resolveReactions].push(resolveReaction);
          this[_.rejectReactions].push(rejectReaction);
        } else if (status === 'resolved') {
          resolveReaction(this[_.value]);
        } else if (status === 'rejected') {
          rejectReaction(this[_.reason]);
        }
        return nextPromise as $Promise.HKT<Promise, T2 | T4, T3 | T5>;
      };
      $Promise.prototype.catch = function <T2 = never, T3 = T1>(
        this: $Promise<T0, T1>, 
        onReject?: (reason: T1) => $Promise.Maybe.Template<Promise, T2, T3>
      ) {
        let nextPromise = this.then(undefined, onReject);
        return nextPromise as $Promise.HKT<Promise, T0 | T2, T3>;
      };
      return $Promise;
    }
  )
);
import Promise = $Promise;

export {$Promise}