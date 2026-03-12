import {ReferencePromise, ReferencePromiseSymbols} from 'lib/Primitive/ReferencePromise/ReferencePromise'
import * as T from 'lib/Type'

interface Promise<TResolved = T.Any, TRejected = T.Any> extends ReferencePromise<TResolved, TRejected> {}
class Promise<TResolved, TRejected> {
  constructor(executor?: ReferencePromise.Executor<TResolved, TRejected>) {
    return new (ReferencePromise<TResolved, TRejected>())(executor);
  }
  static isCanonical = ReferencePromise.isCanonical;
  static resolve = ReferencePromise.resolve;
  static reject = ReferencePromise.reject;
  static await = ReferencePromise.await;
  static all = ReferencePromise.all;
  static race = ReferencePromise.race;
  static any = ReferencePromise.any;
}
import * as semaphore from 'lib/Primitive/ReferencePromise/Semaphore'
import * as throttler from 'lib/Primitive/ReferencePromise/Throttler'
namespace Promise {
  export import Semaphore = semaphore.Semaphore;
  export import Throttler = throttler.Throttler;
}

export {
  Promise,
  Promise as ReferencePromise, ReferencePromiseSymbols,
}