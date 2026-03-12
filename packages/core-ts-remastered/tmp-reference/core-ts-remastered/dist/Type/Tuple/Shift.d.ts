import { Tuple } from 'lib/Type/Tuple';
declare type Shift<TTuple extends Tuple> = Tuple.ShiftN<TTuple, 1>;
export { Shift };
