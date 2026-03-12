import * as T from '@jacob-haskell-curry/core/type';
import '@jacob-haskell-curry/core/type-plus';
import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let Lazy: (tag: T.String, maxDepth?: T.Int) => <T0>(guardThunks: { [K in keyof T0]: () => TypeGuard<T0[K]>; }) => TypeGuard<T0>;
export { Lazy };
export default Lazy;
