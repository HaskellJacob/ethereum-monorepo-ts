import * as T from 'lib/type'

type Value<T, TKeyPath extends T.Key[], D extends T.Int = 10> = (
  D extends 0 ?
  never : {
    0: Value<T[T.Tuple.Head<TKeyPath> & keyof T], T.Any.Cast<T.Tuple.Tail<TKeyPath>, T.Key[]>, T.Int.Prev[D]>;
    1: T;
  }[T.Any.Extend<T.Tuple.Size<TKeyPath>, 0>]
) extends infer TValue ? TValue : never;

export {Value}