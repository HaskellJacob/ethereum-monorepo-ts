import '@jacob-haskell-curry/core/type-plus';
import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let Int: (() => TypeGuard<number>) & {
    String: () => TypeGuard<string>;
};
export { Int };
export default Int;
