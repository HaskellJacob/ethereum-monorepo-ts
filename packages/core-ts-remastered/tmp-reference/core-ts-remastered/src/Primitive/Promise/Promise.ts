import {Class, Class as ClassAlias} from 'lib/Common/Class'
import * as U from 'lib/Util'
import {Function} from 'lib/Type/Function'
import * as T from 'lib/Type'

const SymbolPromise = Symbol('Promise<TResolved>');
const SymbolTResolved = Symbol('TResolved');
const SymbolTRejected = Symbol('TRejected');

declare namespace Promise {
  interface Class<TResolved, TRejected = any> {
    [SymbolPromise]: true;
    [SymbolTResolved]: TResolved;
    [SymbolTRejected]: TRejected;
  }
  namespace Class {
    type Like<TResolved, TRejected = T.Any> = Promise.Class<TResolved, TRejected> | TResolved;
  }
  interface Template<TResolved, TRejected, TPromise extends Promise.Class<TResolved, TRejected>> extends Promise.Class<TResolved, TRejected> {
    state: State;
    value: TResolved;
    reason: TRejected;

    then: (
      <T0Resolved, T1Resolved = never, T0Rejected = never, T1Rejected = never>(
        this: TPromise, 
        onResolve: (value: TResolved) => Promise.Class.Like<T0Resolved, T0Rejected>, 
        onReject?: (reason: TRejected) => Promise.Class.Like<T1Resolved, T1Rejected>
      ) => 
      Promise.Class<
        T0Resolved | T1Resolved, 
        (typeof onReject extends undefined ? TRejected : T1Rejected) | T0Rejected
      >
    );
    catch: <T0Resolved, T0Rejected = never>(this: TPromise, onReject: (reason: TRejected) => Promise.Class.Like<T0Resolved, T0Rejected>) => Promise.Class<TResolved | T0Resolved, T0Rejected>;
  }

  type Resolved<TPromise> = TPromise extends Promise<infer TResolved, any> ? TResolved : never;
  type Rejected<TPromise> = TPromise extends Promise<any, infer TRejected> ? TRejected : never;

  type Like<TResolved, TRejected = T.Any> = Promise<TResolved, TRejected> | TResolved;
  namespace Like {
    //type Resolved<TPromiseLike> = TPromiseLike extends Promise.Like<infer TResolved> ? TResolved : never;
    type Resolved<TPromiseLike> = (
      TPromiseLike extends any ? (
        {
          0: TPromiseLike;
          1: Promise.Resolved<TPromiseLike>;
        }[T.Any.Extend<TPromiseLike, Promise>]
      ) : never
    );
    type Rejected<TPromise> = TPromise extends Promise<any, infer TRejected> ? TRejected : never;
  } 

  interface Constructor {
    <TResolved = unknown, TRejected = T.Any>(): ClassAlias<Promise<TResolved, TRejected>, [callback?: Promise.Callback<TResolved, TRejected>]>;
    isCanonical: (value: any) => value is Promise;
    Capability: <TResolved = any, TRejected = any>() => ClassAlias<Capability<TResolved, TRejected>, []>;
    resolve: <TResolved = void, TRejected = never>(promiseLike?: Promise.Like<TResolved, TRejected>) => Promise<TResolved, TRejected>;
    reject: <TRejected>(reason: TRejected) => Promise<never, TRejected>;
    await: (ms: number) => Promise<void, never>;
    all: (
      <TPromises extends Promise[]>(...promises: TPromises) => 
      Promise<
        {[K in keyof TPromises]: Promise.Resolved<TPromises[K]>},
        {[K in keyof TPromises]: Promise.Rejected<TPromises[K]>}[number]
      >
    );
  }

  interface Resolve<TResolved, TRejected> {
    (value: Promise.Like<TResolved, TRejected>): void;
  }

  interface Reject<TRejected> {
    (reason: TRejected): void;
  }

  interface Callback<TResolved, TRejected> {
    (resolve: Resolve<TResolved, TRejected>, reject: Reject<TRejected>): void;
  }

  type State = 'pending' | 'resolved' | 'rejected';

  interface Capability<TResolved = any, TRejected = any> {
    resolve: (value: TResolved) => void;
    reject: (reason: TRejected) => void;
    promise: Promise<TResolved, TRejected>;
  }
}
interface Promise<TResolved = any, TRejected = any> extends Promise.Template<TResolved, TRejected, Promise<TResolved, TRejected>> {
  _resolve: (value: TResolved) => void;
  _reject: (reason: TRejected) => void;
  _defaultReject: (reason: TRejected) => void;
  _next: (state: Promise.State, value: Promise.Like<TResolved>, reason: TRejected) => void;
  _isHead: T.Boolean;

  resolve: Promise.Resolve<TResolved, TRejected>;
  reject: Promise.Reject<TRejected>;

  then: (
    <T0Resolved, T1Resolved = never, T0Rejected = never, T1Rejected = never>(
      this: Promise<TResolved, TRejected>, 
      onResolve: (value: TResolved) => Promise.Like<T0Resolved, T0Rejected>, 
      onReject?: (reason: TRejected) => Promise.Like<T1Resolved, T1Rejected>
    ) => 
    Promise<
      T0Resolved | T1Resolved, 
      (typeof onReject extends undefined ? TRejected : T1Rejected) | T0Rejected
    >
  );
  catch: <T0Resolved, T0Rejected = never>(this: Promise<TResolved, TRejected>, onReject: (reason: TRejected) => Promise.Like<T0Resolved, T0Rejected>) => Promise<TResolved | T0Resolved, T0Rejected>;
}
let Promise = (function (): Promise.Constructor {
  let Promise = <TResolved = any, TRejected = any>() => (function () {
    let Promise = new Class(function (this: Promise<TResolved, TRejected>, callback: Promise.Callback<TResolved, TRejected> = () => {}) {
      this[SymbolPromise] = true;
      this[SymbolTResolved] = U.placeholder();
      this[SymbolTRejected] = U.placeholder();
      this._resolve = () => {}
      this._reject = reason => {};
      this._defaultReject = reason => {throw reason};
      this._next = (state, value, reason) => {
        this.state = state;
        if (state === 'resolved') {
          if (PromiseAlias.isCanonical(value)) {
            value.then(
              value => this._resolve(this.value = value),
              reason => {
                this._reject(this.reason = reason);
                this._defaultReject(this.reason);
              }
            );
          } else {
            this._resolve(this.value = value);
          }
        } else if (state === 'rejected') {
          this._reject(this.reason = reason);
          this._defaultReject(this.reason);
        }
      };
      this._isHead = 1;
      this.state = 'pending';
      this.value = U.placeholder();
      this.reason = U.placeholder();
      try {
        callback(
          this.resolve = U.memoizeEffect(value => queueMicrotask(() => this._next('resolved', value, U.placeholder()))), 
          this.reject = U.memoizeEffect(reason => queueMicrotask(() => this._next('rejected', U.placeholder(), reason)))
        );
      } catch (err) {
        this.resolve(err);
      }
    });
    Promise.prototype.then = function <T0Resolved, T1Resolved, T0Rejected, T1Rejected>(
      this: Promise<TResolved, TRejected>, 
      onResolve: (value: TResolved) => Promise.Like<T0Resolved, T0Rejected>, 
      onReject?: (reason: TRejected) => Promise.Like<T1Resolved, T1Rejected>
    ) {
      let capability = new (PromiseAlias.Capability<T0Resolved | T1Resolved, (typeof onReject extends undefined ? TRejected : T1Rejected) | T0Rejected>());
      capability.promise._isHead = 0;
      let resolve = (value: TResolved): void => {
        try {
          let promiseLike = onResolve(value);
          if (PromiseAlias.isCanonical(promiseLike)) {
            promiseLike._isHead = 0;
            promiseLike.then(
              value => capability.resolve(value), 
              reason => capability.reject(reason)
            );
          } else {
            capability.resolve(promiseLike);
          }
        } catch (err) {
          capability.reject(err);
        }
      };
      let reject = (reason: TRejected): void => {
        if (onReject) {
          try {
            let promiseLike = onReject(reason);
            if (PromiseAlias.isCanonical(promiseLike)) {
              promiseLike._isHead = 0;
              promiseLike.then(
                value => capability.resolve(value), 
                reason => capability.reject(reason)
              );
            } else {
              capability.resolve(promiseLike);
            }
          } catch (err) {
            capability.reject(err);
          }
        } else {
          capability.reject(reason as TRejected | T1Rejected as T1Rejected)
        }
      };
      if (this.state === 'pending') {
        /*this._resolve = resolve;
        this._reject = reject;*/
        this._resolve = U.apply(this._resolve)(thisResolve => value => {
          thisResolve(value);
          resolve(value);
        });
        this._defaultReject = () => {};
        this._reject = U.apply(this._reject)(thisReject => reason => {
          //this._defaultReject = () => {};
          thisReject(reason);
          reject(reason);
        });
      } else if (this.state === 'resolved') {
        resolve(this.value);
      } else if (this.state === 'rejected') {
        reject(this.reason);
      }
      return capability.promise;
    };
    Promise.prototype.catch = function (this, onReject) {
      return this.then(_ => _, onReject);
    }
    return Promise;
  })();
  let PromiseConstructor = (
    (Promise: <TResolved, TRejected = any>() => ClassAlias<Promise<TResolved, TRejected>, [callback?: Promise.Callback<TResolved, TRejected>]>,
    methods: {[K in keyof Promise.Constructor]: Promise.Constructor[K]}) => (
      Object.assign(Promise, methods) as Promise.Constructor
    )
  );
  return PromiseConstructor(Promise, {
    isCanonical: (value): value is Promise => {
      return typeof value !== 'undefined' && value !== null && !!value[SymbolPromise];
    },
    Capability: () => PromiseCapability(),
    resolve: <TResolved>(promiseLike?: Promise.Like<TResolved>) => {
      if (PromiseAlias.isCanonical(promiseLike)) {
        return promiseLike;
      } else if (promiseLike) {
        return new (PromiseAlias<TResolved>())(resolve => {
          resolve(promiseLike);
        });
      } else {
        return new (PromiseAlias<TResolved | void>())(resolve => {
          resolve(undefined);
        }) as Promise<TResolved>;
      }
    },
    reject: reason => {
      type TRejected = typeof reason;
      return new (PromiseAlias<never, TRejected>())((resolve, reject) => {
        reject(reason);
      });
    },
    await: ms => new (PromiseAlias<void, never>())((resolve, reject) => {
      setTimeout(resolve, ms);
    }),
    all: <TPromises extends Promise[]>(...promises: TPromises) => {
      let promiseAll = new (PromiseAlias<
        {[K in keyof TPromises]: Promise.Resolved<TPromises[K]>},
        {[K in keyof TPromises]: Promise.Rejected<TPromises[K]>}[number]
      >());
      let values: {[K in keyof TPromises]: Promise.Resolved<TPromises[K]>} = U.placeholder([]);
      values.length = promises.length;
      let promise = PromiseAlias.resolve();
      for (let i = 0, n = promises.length; i ^ n; i++) {
        /*for (let j = 0; j ^ n; j++) {
          if (i ^ j) {
            promises[i]._reject = U.apply(promises[i]._reject)(reject => reason => {
              reject(reason);
              promises[j].reject(reason);
            });
          }
        }*/
        promises[i]._resolve = U.apply(promises[i]._resolve)(resolve => value => {
          resolve(value);
          values[i] = value;
        });
        promises[i]._isHead = 0;
        promises[i]._defaultReject = () => {};
        promise = promise.then(() => promises[i]).then(() => {});
      }
      promise.then(
        () => promiseAll.resolve(values),
        reason => promiseAll.reject(reason)
      );
      return promiseAll;
    },
  });
})();
let PromiseAlias = Promise;
let PromiseCapability = (function () {
  let PromiseCapability = <TResolved = any, TRejected = any>() => (function () {
    let PromiseCapability = new Class(function (this: Promise.Capability<TResolved, TRejected>) {
      this.promise = new (Promise<TResolved, TRejected>())((resolve, reject) => {
        this.resolve = resolve;
        this.reject = reject;
      });
    });
    return PromiseCapability;
  })();
  return PromiseCapability;
})();

export {Promise}