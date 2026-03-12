import * as T from 'lib/type'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'

let Null: TypeGuard<T.Null>;
Null = TypeGuard(
  (target, success, error) => (
    target === null ?
    success() :
    error(target)
  ),
  (target): target is T.Null => (
    target === null
  ),
  () => ['Null']
);

export {Null}
export default Null;