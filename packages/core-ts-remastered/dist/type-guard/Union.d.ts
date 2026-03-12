import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let Union: <TGuards extends TypeGuard<any>[]>(...guards: TGuards) => TypeGuard<TypeGuard.TValue<TGuards[number]>>;
export { Union };
export default Union;
