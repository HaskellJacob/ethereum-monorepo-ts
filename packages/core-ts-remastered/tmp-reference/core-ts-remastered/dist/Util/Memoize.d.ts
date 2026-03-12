import * as T from 'lib/Type';
declare let memoize: () => <TFunction extends T.Function<any[], any>>(fn: TFunction) => TFunction;
declare let memoizeEffect: <TFunction extends T.Function<T.Tuple, void>>(fn: TFunction) => TFunction;
export { memoize, memoizeEffect, };
