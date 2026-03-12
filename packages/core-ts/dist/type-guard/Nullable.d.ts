import * as T from 'lib/type';
import { TypeGuard } from 'lib/type-guard/type';
declare let Nullable: <T0>(guard: TypeGuard<T0>) => TypeGuard<T.MaybeDefined<T0>>;
export { Nullable };
