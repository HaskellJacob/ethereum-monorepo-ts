import * as Type from 'lib/Haskell/Type';
import * as T from 'lib/Type';
declare let compareFunctions1: (<TFunction extends T.Function>(fn0: TFunction) => (fn1: TFunction) => (compare?: (a: T.Function.RetN<TFunction, 1>) => (b: T.Function.RetN<TFunction, 1>) => Type.Data.Bool) => T.Function.ModifyRetN<TFunction, Type.Data.Bool, 1>);
export { compareFunctions1 };
