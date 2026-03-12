import * as T from '@jacob-haskell-curry/core/type';
import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let Optional: <T0>(guard: TypeGuard<T0>) => TypeGuard<T0 | T.Undefined>;
export { Optional };
export default Optional;
