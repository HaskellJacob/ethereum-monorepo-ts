import * as T from 'lib/Type'

interface Function<TArgs extends T.Tuple = T.Tuple, TRet extends T.Any = T.Any> {
  (...args: TArgs): TRet;
}
declare namespace Function {
  type Args<TFunction> = TFunction extends Function<infer TArgs, T.Any> ? TArgs : never;
  type Ret<TFunction> = TFunction extends Function<T.Tuple, infer TRet> ? TRet : never;
  type ModifyRet<TFunction, TRet> = (
    TFunction extends T.Function ?
    (..._: T.Function.Args<TFunction>) => ModifyRet<T.Function.Ret<TFunction>, TRet> :
    TRet
  );
  type ModifyRetN<TFunction, TRet, N extends T.Int, TAcc extends T.Tuple = []> = (
    TAcc['length'] extends N ?
    TRet :
    (..._: T.Function.Args<TFunction>) => ModifyRetN<T.Function.Ret<TFunction>, TRet, N, [...TAcc, T.Any]>
  );
  type RetN<TFunction, N extends T.Int, TAcc extends T.Tuple = []> = (
    TAcc['length'] extends N ?
    TFunction :
    RetN<T.Function.Ret<TFunction>, N, [...TAcc, T.Any]>
  );
}

export {Function}