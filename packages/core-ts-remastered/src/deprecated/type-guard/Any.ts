import * as T from 'lib/type'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'
import * as TP from 'lib/type-primitive'

let Any: TypeGuard<T.Any>;
Any = TypeGuard(
  (target, success, error) => {
    return success();
  },
  (target: T.Any): target is T.Any => true,
  () => ['Any']
);

export {Any}
export default Any;