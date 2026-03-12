import * as T from 'lib/type'
import {$create} from 'lib/common'

const memoizeSymbol = Symbol('memoize');
const memoizeEffectSymbol = Symbol('memoizeEffect');

let $memoize = function (): <TFn extends T.Fn>(fn: TFn) => TFn {
  return fn => {
    return ((...args) => {
      if (fn[memoizeSymbol]) {
        return fn[memoizeSymbol];
      }
      return fn[memoizeSymbol] = fn(...args);
    }) as typeof fn;
  }
};

let $memoizeEffect: <TFn extends T.Fn<T.Tuple, void>>(fn: TFn) => TFn = (
  fn => {
    return ((...args) => {
      if (!fn[memoizeEffectSymbol]) {
        fn[memoizeEffectSymbol] = true;
        return fn(...args);
      }
    }) as typeof fn;
  }
);

export {
  $memoize,
  $memoizeEffect,
}