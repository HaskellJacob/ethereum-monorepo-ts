import * as T from 'lib/type'

type Head<
  Ts extends T.Tuple
> =
  {
    0: Ts[0];
    1: never;
  }[T.Any.Extend<T.Tuple.Size<Ts>, 0>];

export {Head}
export default Head;