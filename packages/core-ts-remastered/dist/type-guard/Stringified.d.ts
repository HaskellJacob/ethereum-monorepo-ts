import * as T from '@jacob-haskell-curry/core/type';
import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
import { TG } from '..';
declare let Stringified: (parse: (str: T.String) => T.Any) => <T>(guard: TG.TypeGuard<T>) => TypeGuard<string> & {
    parse: (str: T.String) => T;
};
export { Stringified };
export default Stringified;
