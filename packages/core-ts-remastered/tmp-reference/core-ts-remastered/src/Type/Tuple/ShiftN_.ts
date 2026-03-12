import {Tuple} from 'lib/Type/Tuple'
import {Boolean} from 'lib/Type/Boolean'
import {Any} from 'lib/Type/Any'

type ShiftN_<
  TTuple extends Tuple,
  N extends number,
  TRemovedTuple extends Tuple = Tuple<[]>
> = (
  {
    0: ShiftN_<Tuple.Tail<TTuple>, N, Tuple.Prepend<TRemovedTuple, Tuple.Head<TTuple>>>;
    1: [removedTuple: Tuple.Reverse<TRemovedTuple>, tuple: TTuple];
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

export {ShiftN_}