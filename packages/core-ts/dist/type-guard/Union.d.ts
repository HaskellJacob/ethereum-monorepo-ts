import * as T from 'lib/type';
import { TypeGuard } from 'lib/type-guard/type';
declare let Union: <TGuards extends TypeGuard[]>(...guards: TGuards) => TypeGuard<TypeGuard.TValue<TGuards[T.Int]>>;
export { Union };
