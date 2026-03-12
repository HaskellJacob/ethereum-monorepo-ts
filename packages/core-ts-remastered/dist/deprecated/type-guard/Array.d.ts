import * as T from 'lib/type';
import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let Array: (<T>(guard: TypeGuard<T>) => TypeGuard<T[]>) & {
    _: (numElems: T.Int) => <T_1>(guard: TypeGuard<T_1>) => TypeGuard<T_1[]>;
};
export { Array };
export default Array;
