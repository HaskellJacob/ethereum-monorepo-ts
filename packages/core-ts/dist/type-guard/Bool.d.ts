import * as T from 'lib/type';
import { TypeGuard } from 'lib/type-guard/type';
declare let $Bool: TypeGuard<T.Bool> & {
    _: <T extends T.Bool>(value: T) => TypeGuard<T>;
};
export { $Bool as Bool };
