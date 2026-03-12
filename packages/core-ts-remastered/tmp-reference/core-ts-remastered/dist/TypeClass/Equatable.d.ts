import { Kind0, HKT0 } from 'lib/TypeClass/Common/HKT';
import * as T from 'lib/Type';
interface Equatable0<F extends Kind0> {
    equal: (this: HKT0<F>, other: HKT0<F>) => T.Bool;
    notEqual: (this: HKT0<F>, other: HKT0<F>) => T.Bool;
}
export { Equatable0 };
