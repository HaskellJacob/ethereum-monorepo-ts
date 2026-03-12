import * as T from 'lib/type'

type Ret<
  TFunction
> = TFunction extends T.Function<T.Any, infer TRet> ? TRet : never;

export {Ret}