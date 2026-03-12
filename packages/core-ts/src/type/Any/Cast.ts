import * as T from 'lib/type'

type Cast<T0 extends T.Any, T1 extends T.Any> = (
  {
    0: T1;
    1: T0;
  }[T.Any.Extend<T0, T1>]
);

export {Cast}