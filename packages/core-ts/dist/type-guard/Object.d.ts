import * as T from 'lib/type';
import { TypeGuard } from 'lib/type-guard/type';
declare let $Object: <TTypeGuards extends Record<T.String, TypeGuard>>(guards: TTypeGuards) => TypeGuard<{
    [K in keyof TTypeGuards]: TypeGuard.TValue<TTypeGuards[K]>;
}>;
export { $Object as Object };
