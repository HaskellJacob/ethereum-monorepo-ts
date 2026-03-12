import {Tuple} from 'lib/Type/Tuple'
import {Any} from 'lib/Type/Any'

type ShiftN<
  TTuple extends Tuple,
  N extends number,
  TRemovedTuple extends Tuple = Tuple<[]>
> = (
  {
    0: ShiftN<Tuple.Tail<TTuple>, N, Tuple.Prepend<TRemovedTuple, Tuple.Head<TTuple>>>;
    1: TTuple;
    2: never;
  }[
    Any.If<
    Tuple.HasHead<TTuple>,
      Any.Equal<N, Tuple.Size<TRemovedTuple>>,
      Any.If<
        Any.Equal<0, Tuple.Size<TRemovedTuple>>,
        2, 1
      >
    >
  ]
);

export {ShiftN}