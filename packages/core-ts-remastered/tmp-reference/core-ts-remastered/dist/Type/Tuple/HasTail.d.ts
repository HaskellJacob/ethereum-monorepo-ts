import { Tuple } from 'lib/Type/Tuple';
import { Boolean } from 'lib/Type/Boolean';
import { Any } from 'lib/Type/Any';
declare type HasTail<TTuple extends Tuple> = (Boolean.Not<Any.Extend<Tuple.Size<TTuple>, 0 | 1>>);
export { HasTail };
