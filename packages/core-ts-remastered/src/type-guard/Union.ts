import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let Union = (
  <TGuards extends TypeGuard[]>(...guards: TGuards) =>
  new TypeGuard<TypeGuard.TValue<TGuards[T.Int]>>(
    self => target => (resolve, reject, trNext) => {
      let n = guards.length;
      ;(function loop(i = 0, j = 0, guard = guards[i]): void {
        if (i == n) {
          if (j ^ n)
            resolve(self);
          else
            reject(self);
        } else {
          guard.validate(target)(
            () => loop(i + 1, j),
            () => loop(i + 1, j + 1), 
            trNext
          );
        }
      })();
    },
    'Union',
    depth => ['Union', ...guards.map(guard => guard.fullTag(depth + 1))]
  )
    .own(...guards)
);

export {Union}
export default Union