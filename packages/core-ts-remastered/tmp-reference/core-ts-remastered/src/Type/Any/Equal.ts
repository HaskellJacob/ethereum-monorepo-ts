import * as T from 'lib/Type'

type Equal<T extends T.Any, U extends T.Any> = (
  T.Boolean.And<
    T.Any.Contain<T, U>,
    T.Any.Contain<U, T>
  > extends 1 ? 1 : 0
);

export {Equal}