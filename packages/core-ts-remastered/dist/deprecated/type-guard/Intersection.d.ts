import * as T from 'lib/type';
import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let Intersection: <TGuards extends TypeGuard[]>(...guards: TGuards) => TypeGuard<T.Tuple.Intersect<{
    [I in keyof TGuards]: TypeGuard.TValue<TGuards[I]>;
}>>;
export { Intersection };
export default Intersection;
