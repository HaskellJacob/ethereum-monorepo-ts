import * as Type from 'lib/Haskell/Type'
import * as T from 'lib/Type'

let compareFunctions1: (
  <TFunction extends T.Function>(fn0: TFunction) => (fn1: TFunction) =>
  (compare?: (a: T.Function.RetN<TFunction, 1>) => (b: T.Function.RetN<TFunction, 1>) => Type.Data.Bool) =>
  T.Function.ModifyRetN<TFunction, Type.Data.Bool, 1>
);
compareFunctions1 = (fn0) => (fn1) => (compare = a => b => new Type.Data.Bool(a === b ? 'True' : 'False')) => (
  (..._0) => compare(fn0(..._0))(fn1(..._0))
);

export {
  compareFunctions1
}