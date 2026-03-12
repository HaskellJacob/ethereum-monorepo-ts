import * as T from 'lib/type';
import { TypeGuard } from 'lib/type-guard/type';
declare let Stringified: <T>(guard: TypeGuard<T>, parse: (target: T.String) => T) => TypeGuard<T>;
export { Stringified };
