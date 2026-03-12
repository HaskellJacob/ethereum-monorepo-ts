import * as T from 'lib/type';
import { TypeGuard } from 'lib/type-guard/type';
declare let guard: (<TTypeGuard extends TypeGuard>(guard: TTypeGuard) => (value: T.Any) => TypeGuard.TValue<TTypeGuard>);
export { guard };
