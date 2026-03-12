import * as T from 'lib/type';
import { TypeGuard } from 'lib/type-guard/type';
declare let _Array: (<T>(guard: TypeGuard<T>) => TypeGuard<T[]>) & {
    _: (numElems: T.Int) => <T_1>(guard: TypeGuard<T_1>) => TypeGuard<T_1[]>;
};
export { _Array as Array };
