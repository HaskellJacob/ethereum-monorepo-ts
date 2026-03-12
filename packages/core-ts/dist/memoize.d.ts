import * as T from 'lib/type';
declare let $memoize: () => <TFn extends T.Fn>(fn: TFn) => TFn;
declare let $memoizeEffect: <TFn extends T.Fn<T.Tuple, void>>(fn: TFn) => TFn;
export { $memoize, $memoizeEffect, };
