import * as namespace from 'lib/type/Any/namespace'

type Any = any;
//import Any = namespace;
declare namespace Any {
  export import Extend = namespace.Extend;
  export import Cast = namespace.Cast;
  export import ForbidUnion = namespace.ForbidUnion;
  export import IntersectUnion = namespace.IntersectUnion;
}

export {Any}