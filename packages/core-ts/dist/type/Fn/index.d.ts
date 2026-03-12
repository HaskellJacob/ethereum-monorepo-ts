import * as T from 'lib/type';
import * as fn from 'lib/type/Fn/function';
type Fn<TArgs extends T.Tuple = T.Tuple, TRet = T.Any> = (...args: TArgs) => TRet;
declare namespace Fn {
    export import Args = fn.Args;
    export import Ret = fn.Ret;
}
export { Fn };
