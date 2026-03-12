import * as T from 'lib/Type'

type Permutations<TTuple extends T.Tuple> = (
  {
    0: (
      {
        [K in T.Tuple.Indices<TTuple>]: T.Tuple<[TTuple[K], ...Permutations<T.Tuple.Exclude<TTuple, TTuple[K]>>]>;
      }[T.Tuple.Indices<TTuple>]
    );
    1: TTuple;
  }[T.Any.Extend<T.Tuple.Size<TTuple>, 0 | 1>]
);

export {Permutations}
