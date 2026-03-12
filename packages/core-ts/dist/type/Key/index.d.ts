import * as T from 'lib/type';
import * as fn from 'lib/type/Key/function';
type Key = T.String | T.Int;
declare namespace Key {
    export import Join = fn.Join;
    export import Leaves = fn.Leaves;
    export import Paths = fn.Paths;
}
export { Key };
