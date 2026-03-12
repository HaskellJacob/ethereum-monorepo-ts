import * as T from '@jacob-haskell-curry/core/type';
import * as namespace from 'lib/type/Object/namespace';
type $Object = object;
declare namespace $Object {
    type Key = namespace.Key;
    type Record<TKey extends T.Object.Key = T.Object.Key, TValue = T.Any> = namespace.Record<TKey, TValue>;
    type Pick<TObject extends T.Object, TKey extends keyof TObject> = namespace.Pick<TObject, TKey>;
    type DeepPartial<T0> = namespace.DeepPartial<T0>;
}
interface ObjectMethods {
}
declare let $Object: ObjectMethods;
export { $Object as Object, ObjectMethods };
