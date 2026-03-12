import * as api from 'lib/Type/Any/api';
declare type Any = any;
declare namespace Any {
    export import Extend = api.Extend;
    export import Contain = api.Contain;
    export import Equal = api.Equal;
    export import NotEqual = api.NotEqual;
    export import Cast = api.Cast;
    export import If = api.If;
    export import IntersectUnion = api.IntersectUnion;
    export import Exclude = api.Exclude;
    export import Permutations = api.Permutations;
}
export { Any };
