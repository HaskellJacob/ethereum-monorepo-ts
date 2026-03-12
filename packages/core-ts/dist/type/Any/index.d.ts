import * as fn from 'lib/type/Any/function';
type Any = any;
declare namespace Any {
    export import Cast = fn.Cast;
    export import Exclude = fn.Exclude;
    export import Extend = fn.Extend;
    export import ForbidUnion = fn.ForbidUnion;
    export import IntersectUnion = fn.IntersectUnion;
}
export { Any };
