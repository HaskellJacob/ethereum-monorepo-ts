import {Tuple} from 'lib/Type/Tuple'
import {Any} from 'lib/Type/Any'
import {Boolean} from 'lib/Type/Boolean'

type Concat<T0Tuple extends Tuple, T1Tuple extends Tuple> = (
  {
    0: T0Tuple;
    1: (
      Concat<
        Tuple.Append<T0Tuple, Tuple.Head<T1Tuple>> extends infer TNewTuple ? Any.Cast<TNewTuple, Tuple> : never, 
        Tuple.Shift<T1Tuple>
      >
    );
  }[Tuple.HasHead<T1Tuple>]
);

export {Concat}