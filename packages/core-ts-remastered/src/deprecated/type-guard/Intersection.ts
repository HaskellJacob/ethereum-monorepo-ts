import * as T from 'lib/type'
import {TypeGuard} from 'lib/deprecated/type-guard/TypeGuard'

let Intersection: 
  <TGuards extends TypeGuard[]>(...guards: TGuards) => 
  TypeGuard<T.Tuple.Intersect<{[I in keyof TGuards]: TypeGuard.TValue<TGuards[I]>}>>;
Intersection = (
  <TGuards extends TypeGuard[]>(...guards: TGuards) => 
  TypeGuard(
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
      guards.every(guard => guard(target))
    ),
    (depth) => ['Intersection', ...guards.map(guard => guard.tag(depth + 1))]
  )
);

export {Intersection}
export default Intersection;