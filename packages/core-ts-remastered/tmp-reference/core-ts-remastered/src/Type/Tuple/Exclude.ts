import * as T from 'lib/Type'

type Exclude<TTuple extends T.Tuple, TElem extends T.Any> = (
  TTuple extends T.Tuple<[infer THead, ...infer TTail]> ? (
    {
      0: T.Tuple<[THead, ...Exclude<TTail, TElem>]>;
      1: TTail;
    }[T.Any.Equal<TElem, THead>]
  ) : TTuple
);

export {Exclude}