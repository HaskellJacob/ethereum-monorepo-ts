import * as T from '@jacob-haskell-curry/core/type';
import { TypeGuard } from '@jacob-haskell-curry/core/type-guard/TypeGuard';
declare let Intersection: <TGuards extends TypeGuard<any>[]>(...guards: TGuards) => TypeGuard<T.Tuple.Intersect<{ [I in keyof TGuards]: TypeGuard.TValue<TGuards[I]>; }>>;
export { Intersection };
export default Intersection;
