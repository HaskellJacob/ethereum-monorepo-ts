interface $Fn<TArgs extends any[] = any[], TRet = any> {
  (...args: TArgs): TRet;
  apply: (this: $Fn<TArgs, TRet>, thisArg: any, args: TArgs) => TRet;
  call: (this: $Fn<TArgs, TRet>, thisArg: any, ...args: TArgs) => TRet;
}
class $Fn<TArgs extends any[], TRet> {
  constructor(fn: (...args: TArgs) => TRet) {
    return fn;
  }
}

export {
  $Fn,
  $Fn as $Function
}