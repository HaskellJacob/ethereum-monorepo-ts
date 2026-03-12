import {Tuple} from 'lib/Type/Tuple'

type Split<TTuple extends Tuple, Index extends number> = Tuple.ShiftN_<TTuple, Index>;

export {Split}