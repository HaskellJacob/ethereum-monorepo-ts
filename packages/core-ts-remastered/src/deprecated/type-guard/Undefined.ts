import * as T from 'lib/type'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'

let Undefined: TypeGuard<T.Undefined>;
Undefined = TypeGuard(
  (target, success, error) => (
    typeof target === 'undefined' ?
    success() :
    error(target)
  ),
  (target): target is T.Undefined => (
    typeof target === 'undefined'
  ),
  () => ['Undefined']
);

export {Undefined}
export default Undefined;