import * as T from 'lib/type';
import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let Lazy: <T0>(tag: T.String, guards: {
    [K in keyof T0]: () => TypeGuard<T0[K]>;
}, maxDepth?: T.Int) => TypeGuard<T0>;
export { Lazy };
