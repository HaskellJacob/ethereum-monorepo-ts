import * as T from 'lib/type';
import { TypeGuard } from 'lib/deprecated/type-guard/TypeGuard';
declare let Union: <TGuards extends TypeGuard[]>(...guards: TGuards) => TypeGuard<TypeGuard.TValue<TGuards[T.Int]>>;
export { Union };
export default Union;
