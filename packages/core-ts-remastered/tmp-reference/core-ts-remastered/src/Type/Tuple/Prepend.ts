import {Tuple} from 'lib/Type/Tuple'
import {Any} from 'lib/Type/Any'

type Prepend<TTuple extends Tuple, THead> = (
  ((b: THead, ...as: TTuple) => any) extends ((...as: infer TNewTuple) => any) ? 
  Any.If<
    Any.Equal<1, Tuple.Size<TNewTuple>>,
    [Tuple.Head<TNewTuple>],
    TNewTuple
  > : 
  never
);

export {Prepend}