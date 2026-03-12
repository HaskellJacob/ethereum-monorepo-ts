import {Class, Class as ClassConstructor} from 'lib/Common/Class'
import * as U from 'lib/Util'
import * as T from 'lib/Type'
import * as P from 'lib/Primitive'

interface PromiseSymbols {
  readonly Promise: unique symbol;
  readonly TResolved: unique symbol;
  readonly TRejected: unique symbol;
  readonly resolveReactions: unique symbol;
  readonly rejectReactions: unique symbol;
  readonly status: unique symbol;
  readonly value: unique symbol;
  readonly reason: unique symbol;
}
const PromiseSymbols = {
  Promise: Symbol('Promise<TResolved,TRejected>'),
  TResolved: Symbol('TResolved'),
  TRejected: Symbol('TRejected'),
  resolveReactions: Symbol('resolveReactions'),
  rejectReactions: Symbol('rejectReactions'),
  status: Symbol('status'),
  value: Symbol('value'),
  reason: Symbol('reason'),
} as PromiseSymbols;

declare namespace Promise {
  interface Class<TResolved = T.Any, TRejected = T.Any> {
    [PromiseSymbols.Promise]: true;
    [PromiseSymbols.TResolved]: TResolved;
    [PromiseSymbols.TRejected]: TRejected;
  }
  namespace Class {
    type Able<TResolved, TRejected = never> = Promise.Class<TResolved, TRejected> | TResolved;  
  }
  interface Template<TResolved, TRejected, TPromise extends Promise.Class<TResolved, TRejected>> extends Promise.Class<TResolved, TRejected> {
    then: (
      <T0Resolved = TResolved, T0Rejected = never, T1Resolved = never, T1Rejected = TRejected>
      (this: TPromise,
      onResolve?: (value: TResolved) => Promise.Class.Able<T0Resolved, T0Rejected>,
      onReject?: (reason: TRejected) => Promise.Class.Able<T1Resolved, T1Rejected>) =>
      Promise.Class<T0Resolved | T1Resolved, T0Rejected | T1Rejected>
    );
    catch: (
      <T1Resolved = TResolved, T1Rejected = TRejected>
      (this: TPromise,
      onReject?: (reason: TRejected) => Promise.Class.Able<T1Resolved, T1Rejected>) => Promise.Class<T1Resolved, T1Rejected>
    );
  }
  type TResolved<TPromise> = TPromise extends Promise<infer TResolved, T.Any> ? TResolved : never;
  type TRejected<TPromise> = TPromise extends Promise<T.Any, infer TRejected> ? TRejected : never;

  type Able<TResolved = T.Any, TRejected = T.Any> = Promise<TResolved, TRejected> | TResolved;
  namespace Able {
    type TResolved<TPromiseAble> = TPromiseAble extends Promise.Able<infer TResolved, T.Any> ? TResolved : never;
    type TRejected<TPromiseAble> = (
      {
        0: never;
        1: Promise.TRejected<TPromiseAble>;
      }[T.Any.Extend<TPromiseAble, Promise>]
    );
  }

  interface Constructor {
    <TResolved = T.Any, TRejected = T.Any>(): ClassConstructor<Promise<TResolved, TRejected>, [
      executor?: Promise.Executor<TResolved, TRejected>
    ]>;
  }

  interface Static {
    isCanonical: (target: T.Any) => target is Promise;
    resolve: <TResolved = void, TRejected = never>(value?: Promise.Able<TResolved, TRejected>) => Promise<TResolved, TRejected>;
    reject: <TRejected>(reason: TRejected) => Promise<never, TRejected>;
    await: (ms: T.Int) => Promise<void, never>;
    all: (
      <TPromiseAbles extends Promise.Able[]>(...promiseAbles: TPromiseAbles) => 
      Promise<
        {[K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>},
        {[K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>}[number]
      >
    );
    race: (
      <TPromiseAbles extends Promise.Able[]>(...promiseAbles: TPromiseAbles) => 
      Promise<
        {[K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>}[number],
        {[K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>}[number]
      >
    );
    any: (
      <TPromiseAbles extends Promise.Able[]>(...promiseAbles: TPromiseAbles) => 
      Promise<
        {[K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>}[number],
        {[K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>}
      >
    );
  }

  interface Resolve<TResolved, TRejected> {
    (value: Promise.Able<TResolved, TRejected>): void;
  }

  interface Reject<TRejected> {
    (reason: TRejected): void;
  }
  
  interface Executor<TResolved, TRejected> {
    (resolve: Promise.Resolve<TResolved, TRejected>, reject: Promise.Reject<TRejected>): void;
  }

  type Status = 'pending' | 'resolved' | 'rejected';
}
interface Promise<TResolved = T.Any, TRejected = T.Any> extends Promise.Template<TResolved, TRejected, Promise<TResolved, TRejected>> {
  [PromiseSymbols.resolveReactions]: T.Function<[value: TResolved], void>[];
  [PromiseSymbols.rejectReactions]: T.Function<[reason: TRejected], void>[];
  [PromiseSymbols.status]: Promise.Status;
  [PromiseSymbols.value]: TResolved;
  [PromiseSymbols.reason]: TRejected;
  resolve: Promise.Resolve<TResolved, TRejected>;
  reject: Promise.Reject<TRejected>;

  then: (
    <T0Resolved = TResolved, T0Rejected = never, T1Resolved = never, T1Rejected = TRejected>
    (this: Promise<TResolved, TRejected>,
    onResolve?: (value: TResolved) => Promise.Able<T0Resolved, T0Rejected>,
    onReject?: (reason: TRejected) => Promise.Able<T1Resolved, T1Rejected>) =>
    Promise<T0Resolved | T1Resolved, T0Rejected | T1Rejected>
  );
  catch: (
    <T1Resolved = TResolved, T1Rejected = TRejected>
    (this: Promise<TResolved, TRejected>,
    onReject?: (reason: TRejected) => Promise.Able<T1Resolved, T1Rejected>) => Promise<T1Resolved, T1Rejected>
  );
}
let Promise = (function (): Promise.Constructor & Promise.Static {
  let Promise: Promise.Constructor;
  Promise = <TResolved = T.Any, TRejected = T.Any>() => (function () {
    let Promise = new Class<Promise<TResolved, TRejected>, [executor?: Promise.Executor<TResolved, TRejected>]>(
      function (this, executor = () => {}) {
        this[PromiseSymbols.Promise] = true;
        this[PromiseSymbols.TResolved] = U.placeholder();
        this[PromiseSymbols.TRejected] = U.placeholder();
        this[PromiseSymbols.status] = 'pending';
        this[PromiseSymbols.value] = U.placeholder();
        this[PromiseSymbols.reason] = U.placeholder();
        this[PromiseSymbols.resolveReactions] = [];
        this[PromiseSymbols.rejectReactions] = [];
        this.resolve = U.memoizeEffect(value => queueMicrotask(() => {
          if (this[PromiseSymbols.status] !== 'pending') {
            return;
          }
          if (PromiseAlias.isCanonical(value)) {
            value.then(
              value => {
                this[PromiseSymbols.resolveReactions].forEach(reaction => reaction(value));
                this[PromiseSymbols.status] = 'resolved';
                this[PromiseSymbols.value] = value;
              }, 
              () => {}
            );
          } else {
            this[PromiseSymbols.resolveReactions].forEach(reaction => reaction(value));
            this[PromiseSymbols.status] = 'resolved';
            this[PromiseSymbols.value] = value;
          }
        }));
        this.reject = U.memoizeEffect(reason => queueMicrotask(() => {
          if (this[PromiseSymbols.status] !== 'pending') {
            return;
          }
          let rejectReactions = this[PromiseSymbols.rejectReactions];
          if (rejectReactions.length == 0) {
            //rejectReactions.push(reason => {throw reason});
            rejectReactions.push(reason => {
              console.error('An unhandled promise is encountered.');
              console.error(reason);
            });
          }
          rejectReactions.forEach(reaction => reaction(reason));
          this[PromiseSymbols.status] = 'rejected';
          this[PromiseSymbols.reason] = reason;
        }));
        try {
          executor(this.resolve, this.reject);
        } catch (reason) {
          this.reject(reason);
        }
      }
    );
    Promise.prototype.then = function <T0Resolved = TResolved, T0Rejected = never, T1Resolved = never, T1Rejected = TRejected>(
      this: Promise<TResolved, TRejected>,
      onResolve: (value: TResolved) => Promise.Able<T0Resolved, T0Rejected> = _ => _ as TResolved | T0Resolved as T0Resolved,
      onReject: (reason: TRejected) => Promise.Able<T1Resolved, T1Rejected> = (_): T1Resolved => {throw _} 
    ) {
      let nextPromise = new (PromiseAlias<T0Resolved | T1Resolved, T0Rejected | T1Rejected>());
      let resolveReaction: T.Function<[value: TResolved], void>;
      let rejectReaction: T.Function<[reason: TRejected], void>;
      resolveReaction = value => U.tryCatch(
        () => onResolve(value),
        promiseAble => {
          if (PromiseAlias.isCanonical(promiseAble)) {
            promiseAble.then(nextPromise.resolve, nextPromise.reject);
          } else {
            nextPromise.resolve(promiseAble);
          }
        },
        (reason: T0Rejected) => {
          nextPromise.reject(reason);
        }
      );
      rejectReaction = reason => U.tryCatch(
        () => onReject(reason),
        promiseAble => {
          if (PromiseAlias.isCanonical(promiseAble)) {
            promiseAble.then(nextPromise.resolve, nextPromise.reject);
          } else {
            nextPromise.resolve(promiseAble);
          }
        },
        (reason: T1Rejected) => {
          nextPromise.reject(reason);
        }
      );
      let status = this[PromiseSymbols.status];
      if (status === 'pending') {
        this[PromiseSymbols.resolveReactions].push(resolveReaction);
        this[PromiseSymbols.rejectReactions].push(rejectReaction);
      } else if (status === 'resolved') {
        resolveReaction(this[PromiseSymbols.value]);
      } else if (status === 'rejected') {
        rejectReaction(this[PromiseSymbols.reason]);
      }
      return nextPromise;
    };
    Promise.prototype.catch = function <T1Resolved = TResolved, T1Rejected = TRejected>(
      this: Promise<TResolved, TRejected>,
      onReject?: (reason: TRejected) => Promise.Able<T1Resolved, T1Rejected>
    ) {
      let nextPromise = this.then(undefined, onReject) as Promise<T1Resolved, T1Rejected>;
      return nextPromise;
    }
    return Promise;
  })();
  let isCanonical: Promise.Static['isCanonical'];
  isCanonical = (target): target is Promise => (
    target !== undefined && target !== null && !!target[PromiseSymbols.Promise]
  );
  let resolve: Promise.Static['resolve'];
  resolve = <TResolved = void, TRejected = never>(value?: Promise.Able<TResolved, TRejected>) => {
    if (value === undefined) {
      return new (Promise<TResolved | void, TRejected | never>())(resolve => resolve(value)) as Promise<TResolved, TRejected>
    } else if (PromiseAlias.isCanonical(value)) {
      return value;
    }
    return new (Promise<TResolved, TRejected>())((resolve) => resolve(value));
  }
  let reject: Promise.Static['reject'];
  reject = <TReject>(reason: TReject) => (
    new (Promise<never, TReject>())((_, reject) => reject(reason))
  )
  let await: Promise.Static['await'];
  await = ms => (
    new (Promise<void, never>())(resolve => {
      setTimeout(resolve, ms);
    })
  );
  let all: Promise.Static['all'];
  all = <TPromiseAbles extends Promise.Able[]>(...promiseAbles: TPromiseAbles) => {
    let nextPromise = new (Promise<
      {[K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>},
      {[K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>}[number]
    >());
    let i = 0, n = promiseAbles.length;
    let values: {[K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>} = U.placeholder([]);
    values.length = n;
    if (n == 0) {
      nextPromise.resolve(values);
    } else {
      promiseAbles.forEach((promiseAble, iPromiseAble) => {
        PromiseAlias.resolve(promiseAble).then(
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
  all = <TPromiseAbles extends Promise.Able[]>(...promiseAbles: TPromiseAbles) => {
    let nextPromise = new (Promise<
      {[K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>},
      {[K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>}[number]
    >());
    let n = promiseAbles.length;
    let values: {[K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>} = U.placeholder([]);
    values.length = n;
    if (n == 0) {
      nextPromise.resolve(values);
    } else {
      promiseAbles.reduce<Promise<void, never>>((promise, promiseAble, iPromisable) => {
        promiseAble = resolve(promiseAble).then(
          value => {values[iPromisable] = value},
          nextPromise.reject
        );
        return promise.then(() => promiseAble);
      }, resolve())
        .then(
          () => nextPromise.resolve(values),
          () => {}
        );
    }
    return nextPromise;
  };
  let race: Promise.Static['race'];
  race = <TPromiseAbles extends Promise.Able[]>(...promiseAbles: TPromiseAbles) => {
    let nextPromise = new (Promise<
      {[K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>}[number],
      {[K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>}[number]
    >());
    if (promiseAbles.length != 0) {
      promiseAbles.forEach(promiseAble => {
        resolve(promiseAble).then(
          nextPromise.resolve,
          nextPromise.reject
        );
      });
    }
    return nextPromise;
  };
  let any: Promise.Static['any'];
  any = <TPromiseAbles extends Promise.Able[]>(...promiseAbles: TPromiseAbles) => {
    let nextPromise = new (Promise<
      {[K in keyof TPromiseAbles]: Promise.Able.TResolved<TPromiseAbles[K]>}[number],
      {[K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>}
    >());
    let reasons: {[K in keyof TPromiseAbles]: Promise.Able.TRejected<TPromiseAbles[K]>} = U.placeholder([]);
    let i = 0, n = promiseAbles.length;
    if (n == 0) {
      nextPromise.reject(reasons);
    } else {
      promiseAbles.forEach((promiseAble, iPromiseAble) => {
        resolve(promiseAble).then(
          nextPromise.resolve,
          reason => {
            reasons[iPromiseAble] = reason;
            if (!((++i) ^ n)) {
              nextPromise.reject(reasons);
            }
          }
        );
      });
    }
    return nextPromise;
  };
  return P.Object.assign(Promise, {
    isCanonical,
    resolve,
    reject,
    await,
    all,
    race,
    any,
  });
})();
let PromiseAlias = Promise;

export {Promise as ReferencePromise, PromiseSymbols as ReferencePromiseSymbols}