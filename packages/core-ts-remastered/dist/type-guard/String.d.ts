import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let String: (() => TypeGuard<string>) & {
    _: <T extends string>(str: T) => TypeGuard<T>;
};
export { String };
export default String;
