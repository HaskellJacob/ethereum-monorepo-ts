import {Tuple} from 'lib/Type/Tuple'
import {Boolean} from 'lib/Type/Boolean'
import {Any} from 'lib/Type/Any'

type Last<TTuple extends Tuple> = (
  {
    0: Tuple.Head<TTuple>;
    1: Last<Tuple.Tail<TTuple>>;
    2: never
  }[(
    Tuple.HasHead<TTuple> extends 0 ?
    2 :
    Tuple.HasTail<TTuple>
  )]
);

export {Last}