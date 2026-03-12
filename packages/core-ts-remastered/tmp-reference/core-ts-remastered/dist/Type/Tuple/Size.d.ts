import { Tuple } from 'lib/Type/Tuple';
declare type Size<TTuple extends Tuple> = TTuple['length'];
export { Size };
