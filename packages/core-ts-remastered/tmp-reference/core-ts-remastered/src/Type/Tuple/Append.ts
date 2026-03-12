import {Tuple} from 'lib/Type/Tuple'
import {Any} from 'lib/Type/Any'
import {Boolean} from 'lib/Type/Boolean'

type Append<TTuple extends Tuple, TLast extends Any, TNewTuple extends Tuple = Tuple<[TLast]>> = (
  {
    0: (
      Append<
        Tuple.Pop<TTuple> extends infer TTuple ? Any.Cast<TTuple, Tuple> : never, 
        TLast, 
        Tuple.Prepend<TNewTuple, Tuple.Last<TTuple>>
      >
    );
    1: TNewTuple;
  }[Boolean.Not<Tuple.HasHead<TTuple>>]
);

export {Append}