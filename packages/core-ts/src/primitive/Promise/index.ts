export * from 'lib/primitive/Promise/impl'
import {$Promise} from 'lib/primitive/Promise/impl'
import * as T from 'lib/type'

interface $PromiseES6<T0 = T.Any, T1 = T.Any> extends $Promise<T0, T1> {
}
class $PromiseES6<T0, T1> {
  constructor(executor?: $Promise.Executor<T0, T1>) {
    return new ($Promise<T0, T1>())(executor);
  }
  static is: (target: T.Any) => target is $Promise = (
    $Promise.is
  );
  static resolve: <T0 = void, T1 = never>(value?: $Promise.Maybe<T0, T1>) => $Promise<T0, T1> = (
    $Promise.resolve
  );
  static reject: <T1>(reason: T1) => $Promise<never, T1> = (
    $Promise.reject
  );
  static await: (ms: T.Int) => $Promise<void, never> = (
    $Promise.await
  );
  static all: (
    <TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => 
    $Promise<
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>},
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>}[T.Int]
    >
  ) = (
    $Promise.all
  );
  static race: (
    <TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => 
    $Promise<
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>}[T.Int],
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>}[T.Int]
    >
  ) = (
    $Promise.race
  );
  static any: (
    <TPromiseMaybes extends $Promise.Maybe[]>(...promiseMaybes: TPromiseMaybes) => 
    $Promise<
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TResolved<TPromiseMaybes[K]>}[T.Int],
      {[K in keyof TPromiseMaybes]: $Promise.Maybe.TRejected<TPromiseMaybes[K]>}
    >
  ) = (
    $Promise.any
  );
}
export {$PromiseES6, $PromiseES6 as Promise}