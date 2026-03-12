import { Any } from 'lib/Type/Any';
import * as api from 'lib/Type/Tuple/api';
declare type Tuple<TTuple extends Any[] = Any[]> = TTuple;
declare namespace Tuple {
    type Size<TTuple extends Tuple> = api.Size<TTuple>;
    type Prepend<TTuple extends Tuple, THead> = api.Prepend<TTuple, THead>;
    type Append<TTuple extends Tuple, THead> = api.Append<TTuple, THead>;
    type Head<TTuple extends Tuple> = api.Head<TTuple>;
    type Tail<TTuple extends Tuple> = api.Tail<TTuple>;
    type HasHead<TTuple extends Tuple> = api.HasHead<TTuple>;
    type HasTail<TTuple extends Tuple> = api.HasTail<TTuple>;
    type Last<TTuple extends Tuple> = api.Last<TTuple>;
    type ShiftN<TTuple extends Tuple, N extends number> = api.ShiftN<TTuple, N>;
    type ShiftN_<TTuple extends Tuple, N extends number> = api.ShiftN_<TTuple, N>;
    type Split<TTuple extends Tuple, Index extends number> = api.Split<TTuple, Index>;
    type Shift<TTuple extends Tuple> = api.Shift<TTuple>;
    type Reverse<TTuple extends Tuple> = api.Reverse<TTuple>;
    type Pop<TTuple extends Tuple> = api.Pop<TTuple>;
    type Concat<T0Tuple extends Tuple, T1Tuple extends Tuple> = api.Concat<T0Tuple, T1Tuple>;
    export import Exclude = api.Exclude;
    export import Indices = api.Indices;
    export import StringIndices = api.StringIndices;
    export import Permutations = api.Permutations;
    export import Repeat = api.Repeat;
}
export { Tuple };
