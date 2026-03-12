import * as T from 'lib/Type'
import {create} from 'lib/Util/Common'

const SymbolMemoize = Symbol('memoize');
const SymbolMemoizeEffect = Symbol('memoizeEffect');

let memoize = function (): <TFunction extends T.Function>(fn: TFunction) => TFunction {
  return fn => {
    return ((...args) => {
      
      if (fn[SymbolMemoize]) {

      }
      return fn(...args);
    }) as typeof fn;
  }
};

let memoizeEffect: <TFunction extends T.Function<T.Tuple, void>>(fn: TFunction) => TFunction = (
  fn => {
    return ((...args) => {
      if (!fn[SymbolMemoizeEffect]) {
        fn[SymbolMemoizeEffect] = true;
        return fn(...args);
      }
    }) as typeof fn;
  }
);

export {
  memoize,
  memoizeEffect,
}