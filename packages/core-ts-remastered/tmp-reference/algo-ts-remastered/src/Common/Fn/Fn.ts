import {Class} from '@packages/core/common/Class'

declare namespace Fn {
  interface Template<TFn, TArgs extends any[], TRet> extends Methods.Template<TFn, TArgs, TRet> {}
  
  namespace Methods {
    interface Template<TFn, TArgs extends any[], TRet> {
      apply: (this: TFn, thisArg: any, args: TArgs) => TRet;
      call: (this: TFn, thisArg: any, ...args: TArgs) => TRet;
    }
  }
  interface Methods<TArgs extends any[], TRet> extends Methods.Template<Fn<TArgs, TRet>, TArgs, TRet> {}
}
interface Fn<TArgs extends any[], TRet> extends Fn.Template<Fn<TArgs, TRet>, TArgs, TRet> {
  (...args: TArgs): TRet;
}
let Fn = <TArgs extends any[], TRet>(fn: (...args: TArgs) => TRet) => (
  (function () {
    let Fn = Class.create(function (this: Fn<TArgs, TRet>) {
      let instance: typeof this = fn;
      return instance;
    });
    return Fn;
  })()
);

export default Fn;
export {Fn}