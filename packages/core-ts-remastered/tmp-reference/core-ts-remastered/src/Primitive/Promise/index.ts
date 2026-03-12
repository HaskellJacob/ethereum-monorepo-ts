import {Promise} from 'lib/Primitive/Promise/Promise'
import {Any} from 'lib/Type/Any'
import {Class} from 'lib/Common/Class'

/*interface PromiseCapability<TResolved = Any, TRejected = Any> extends PromiseAlias.Capability<TResolved, TRejected> {}
class PromiseCapability<TResolved = Any, TRejected = Any> {
  constructor() {
    return new (PromiseAlias.Capability<TResolved, TRejected>());
  }
}*/
interface PromiseAlias<TResolved = any, TRejected = any> extends Promise<TResolved, TRejected> {}
class PromiseAlias<TResolved = any, TRejected = any> {
  constructor(callback?: Promise.Callback<TResolved, TRejected>) {
    return new (Promise<TResolved, TRejected>())(callback);
  }
  static resolve = Promise.resolve;
  static reject: <TRejected>(reason: TRejected) => PromiseAlias<never, TRejected> = (
    Promise.reject
  );
  static await = Promise.await;
  static all = Promise.all;
  //static Capability = PromiseCapability;
}
namespace PromiseAlias {
  export interface Capability<TResolved = Any, TRejected = Any> extends Promise.Capability<TResolved, TRejected> {}
  export class Capability<TResolved = Any, TRejected = Any> {
    constructor() {
      return new (Promise.Capability<TResolved, TRejected>());
    }
  }
}

export {PromiseAlias as Promise}