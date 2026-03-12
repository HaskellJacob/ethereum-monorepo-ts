import { Tuple } from 'lib/Type/Tuple/Tuple';
import { Any } from 'lib/Type/Any';
declare type HasHead<TTuple extends Tuple> = (Any.NotEqual<0, Tuple.Size<TTuple>>);
export { HasHead };
