import * as Common from 'lib/Primitive/Object/Common';
import * as Deep from 'lib/Primitive/Object/Deep_';
declare namespace ObjectAlias {
    export import assign = Common.assign;
    export import merge = Common.merge;
    export import keys = Common.keys;
    export import shallowMerge = Deep.shallowMerge;
    export import deepMerge = Deep.deepMerge;
}
export { ObjectAlias as Object };
