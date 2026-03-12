import * as T from 'lib/type';
import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let Stringified: <T>(guard: TypeGuard<T>, parse: (target: T.String) => T) => TypeGuard<T>;
export { Stringified };
export default Stringified;
