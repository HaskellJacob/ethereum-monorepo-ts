import * as T from '@jacob-haskell-curry/core/type';
import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let Array: (<T0>(guard: TypeGuard<T0>) => TypeGuard<T0[]>) & {
    _: (numElems?: T.Int) => <T0>(guard: TypeGuard<T0>) => TypeGuard<T0[]>;
};
export { Array };
export default Array;
