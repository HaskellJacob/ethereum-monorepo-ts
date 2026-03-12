import * as T from 'lib/type'

type Tail<
  Ts extends T.Tuple
> = (
  {
    0: Ts extends [T.Any, ...infer TTail] ? T.Tuple<TTail> : never;
    1: never;
  }[T.Any.Extend<T.Tuple.Size<Ts>, 0>]
);

export {Tail}