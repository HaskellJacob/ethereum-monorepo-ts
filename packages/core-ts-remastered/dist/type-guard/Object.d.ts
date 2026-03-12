import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let $Object: <TTypeGuards extends Record<string, TypeGuard<any>>>(guards: TTypeGuards) => TypeGuard<{ [K in keyof TTypeGuards]: TypeGuard.TValue<TTypeGuards[K]>; }>;
export { $Object as Object };
export default $Object;
