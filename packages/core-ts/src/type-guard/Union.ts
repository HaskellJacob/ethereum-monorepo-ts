import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import {Array} from 'lib/primitive'
import * as TP from 'lib/type-primitive'

let Union: <TGuards extends TypeGuard[]>(...guards: TGuards) => TypeGuard<TypeGuard.TValue<TGuards[T.Int]>>;
Union = <TGuards extends TypeGuard[]>(...guards: TGuards) => (
  newTypeGuard(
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
      new Array(guards).some(guard => guard(target))
    ),
    (depth) => ['Union', ...new Array(guards).map(guard => guard.tag(depth + 1)).array()]
  )
);

export {Union}