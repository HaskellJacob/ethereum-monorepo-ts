import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Intersection = (
  <TGuards extends TypeGuard[]>(...guards: TGuards) =>
  new TypeGuard<T.Tuple.Intersect<{[I in keyof TGuards]: TypeGuard.TValue<TGuards[I]>}>>(
    self => target => (resolve, reject, trNext) => {
      let n = guards.length;
      ;(function loop(i = 0, j = 0, guard = guards[i]): void {
        if (i == n) {
          if (j ^ n)
            reject(self);
          else
            resolve(self);
        } else {
          guard.validate(target)(
            () => loop(i + 1, j + 1),
            () => loop(i + 1, j),
            trNext
          );
        }
      })();
    },
    'Intersection',
    depth => ['Intersection', ...guards.map(guard => guard.fullTag(depth + 1))]
  )
    .own(...guards)
);

export {Intersection}
export default Intersection