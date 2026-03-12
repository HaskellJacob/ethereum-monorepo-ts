import * as T from 'lib/type'
import * as $ from 'lib/common'

declare namespace Function {
  type Args<
    TFunction
  > = TFunction extends Function<infer TArgs> ? TArgs : never;
  type Ret<
    TFunction
  > = TFunction extends Function<T.Any, infer TRet> ? TRet : never;
}
interface Function<TArgs extends T.Any[] = T.Any[], TRet = T.Any> {
  (...args: TArgs): TRet;
}
interface FunctionPlus<TArgs extends T.Any[] = T.Any[], TRet = T.Any> extends Function {
  apply: (this: Function<TArgs, TRet>, thisArg: T.Any, args: TArgs) => TRet;
  call: (this: Function<TArgs, TRet>, thisArg: T.Any, ...args: TArgs) => TRet;
  bind: (this: Function<TArgs, TRet>, thisArg: T.Any) => Function<TArgs, TRet>;
}
class FunctionPlus<TArgs extends T.Any[], TRet> {
  constructor(fn: (...args: TArgs) => TRet) {
    return fn;
  }
  static clone = (
    <TFunction extends FunctionPlus>(fn: TFunction):
    TFunction =>
    $.applyL(fn)(fn => (
      (..._) => fn(..._)
    ) as typeof fn)
  );
}

export {Function, FunctionPlus}
export default Function;