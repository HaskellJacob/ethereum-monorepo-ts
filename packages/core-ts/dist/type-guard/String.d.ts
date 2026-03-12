import * as T from 'lib/type';
import { TypeGuard } from 'lib/type-guard/type';
declare let $String: TypeGuard<T.String> & {
    _: <T extends T.String>(value: T) => TypeGuard<T.String<T>>;
};
export { $String as String };
