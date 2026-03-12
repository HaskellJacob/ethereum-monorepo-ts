import * as api from 'lib/Type/Object/api';
import * as T from 'lib/Type';
declare type Object<T = T.Any> = T;
declare namespace Object {
    export import Readonly = api.Readonly;
    export import Pick = api.Pick;
    export import DeepSelfMerge = api.DeepSelfMerge;
    export import Omit = api.Omit;
    export import Partial = api.Partial;
    export import Required = api.Required;
    export import Record = api.Record;
}
export { Object };
