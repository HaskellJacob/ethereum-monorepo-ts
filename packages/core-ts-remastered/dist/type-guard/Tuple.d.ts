import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let Tuple: <TTypeGuards extends TypeGuard<any>[]>(...guards: TTypeGuards) => TypeGuard<{ [I in keyof TTypeGuards]: TypeGuard.TValue<TTypeGuards[I]>; }>;
export { Tuple };
export default Tuple;
