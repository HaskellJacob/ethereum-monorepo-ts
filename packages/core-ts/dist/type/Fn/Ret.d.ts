import * as T from 'lib/type';
type Ret<TFn> = TFn extends ((...args: T.Tuple) => infer TRet) ? TRet : never;
export { Ret };
