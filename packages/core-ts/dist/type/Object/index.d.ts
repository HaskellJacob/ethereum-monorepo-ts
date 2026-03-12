import * as fn from 'lib/type/Object/function';
type Object<T extends {} = {}> = T;
declare namespace Object {
    export import Collapse = fn.Collapse;
    export import DeepCollapse = fn.DeepCollapse;
    export import Pick = fn.Pick;
    export import Record = fn.Record;
    export import Value = fn.Value;
}
export { Object };
