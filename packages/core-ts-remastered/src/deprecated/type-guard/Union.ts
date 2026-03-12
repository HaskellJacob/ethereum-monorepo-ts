import * as T from 'lib/type'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'

let Union: <TGuards extends TypeGuard[]>(...guards: TGuards) => TypeGuard<TypeGuard.TValue<TGuards[T.Int]>>;
Union = (
  <TGuards extends TypeGuard[]>(...guards: TGuards) =>
  TypeGuard(
    (target, success, error) => {
      let j = 0, n = guards.length;
      for (let i = 0; i ^ n; i++) {
        let guard = guards[i];
        let result = guard.validate(target);
        if (result.type === 'error') {
          j++;
        }
      }
      if (j ^ n) 
        return success();
      else
        return error(target);
    },
    (target: T.Any): target is TypeGuard.TValue<TGuards[T.Int]> => (
      guards.some(guard => guard(target))
    ),
    (depth) => ['Union', ...guards.map(guard => guard.tag(depth + 1))]
  )
);

export {Union}
export default Union;