import * as fn from 'lib/type/Tuple/function';
type Tuple<T extends any[] = any[]> = T;
declare namespace Tuple {
    export import Append = fn.Append;
    export import Concat = fn.Concat;
    export import Cons = fn.Cons;
    export import Flatten = fn.Flatten;
    export import Size = fn.Size;
    export import Head = fn.Head;
    export import Intersect = fn.Intersect;
    export import Leaves = fn.Leaves;
    export import Paths = fn.Paths;
    export import Tail = fn.Tail;
}
export { Tuple };
