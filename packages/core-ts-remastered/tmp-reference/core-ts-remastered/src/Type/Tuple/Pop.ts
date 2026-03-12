import {Tuple} from 'lib/Type/Tuple'
import {Boolean} from 'lib/Type/Boolean'
import {Any} from 'lib/Type/Any'

type Pop<TTuple extends Tuple, TNewTuple extends Tuple = Tuple<[]>> = (
  {
    0: Tuple.Reverse<TNewTuple>;
    1: Pop<Tuple.Tail<TTuple>, Tuple.Prepend<TNewTuple, Tuple.Head<TTuple>>>;
    2: never;
  }[
    Any.If<
      Boolean.And<Any.Equal<0, Tuple.Size<TTuple>>, Any.Equal<0, Tuple.Size<TNewTuple>>>, 
      2,
      Tuple.HasTail<TTuple>
    >
  ]
);

export {Pop}