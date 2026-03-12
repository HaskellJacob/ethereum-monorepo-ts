import * as T from 'lib/type';
import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let $Object: <TTypeGuards extends Record<T.String, TypeGuard>>(guards: TTypeGuards) => TypeGuard<{
    [K in keyof TTypeGuards]: TypeGuard.TValue<TTypeGuards[K]>;
}>;
export { $Object as Object };
export default $Object;
