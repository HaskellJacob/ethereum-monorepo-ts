import * as T from 'lib/type';
import * as namespace from 'lib/type/Tuple/namespace';
type Tuple<T extends T.Any[] = T.Any[]> = T;
declare namespace Tuple {
    export import Append = namespace.Append;
    export import Concat = namespace.Concat;
    export import Cons = namespace.Cons;
    export import Flatten = namespace.Flatten;
    export import Size = namespace.Size;
    export import Head = namespace.Head;
    export import Intersect = namespace.Intersect;
    export import Leaves = namespace.Leaves;
    export import Paths = namespace.Paths;
    export import Tail = namespace.Tail;
}
export { Tuple };
