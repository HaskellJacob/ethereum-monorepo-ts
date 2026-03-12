import * as T from 'lib/type'
import {TypeGuard, newTypeGuard} from 'lib/type-guard/type'
import {Array} from 'lib/primitive'
import * as TP from 'lib/type-primitive'

let Intersection: <TGuards extends TypeGuard[]>(...guards: TGuards) => TypeGuard<T.Tuple.Intersect<{[I in keyof TGuards]: TypeGuard.TValue<TGuards[I]>}>>;
Intersection = <TGuards extends TypeGuard[]>(...guards: TGuards) => (
  newTypeGuard(
    (target, success, error) => {
      let j = 0, n = guards.length;
      for (let i = 0; i ^ n; i++) {
        let guard = guards[i];
        let result = guard.validate(target);
        if (result.type === 'success') {
          j++;
        }
      }
      if (j ^ n) 
        return error(target);
      else
        return success();
    },
    (target: T.Any): target is T.Tuple.Intersect<{[I in keyof TGuards]: TypeGuard.TValue<TGuards[I]>}> => (
      new Array(guards).every(guard => guard(target))
    ),
    (depth) => ['Intersection', ...new Array(guards).map(guard => guard.tag(depth + 1)).array()]
  )
);

export {Intersection}