import * as T from 'lib/type'
import * as namespace from 'lib/type/Function/namespace'

type Function<
  TArgs extends T.Any[] = T.Any[], 
  TRet = T.Any
> = (...args: TArgs) => TRet;
//import Function = namespace;
declare namespace Function {
  export import Args = namespace.Args;
  export import Ret = namespace.Ret;
}

export {Function}