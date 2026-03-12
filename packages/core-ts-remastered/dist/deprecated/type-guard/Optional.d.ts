import * as T from 'lib/type';
import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let Optional: <T0>(guard: TypeGuard<T0>) => TypeGuard<T.Optional<T0>>;
export { Optional };
export default Optional;
