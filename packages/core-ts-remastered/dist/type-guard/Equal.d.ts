import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let Equal: <T>() => <U extends T>(value: U) => TypeGuard<U>;
export { Equal };
export default Equal;
