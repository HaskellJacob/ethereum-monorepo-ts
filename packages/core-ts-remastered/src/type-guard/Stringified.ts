import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'
import $, { TG } from '..';

let Stringified = (
  (parse: (str: T.String) => T.Any) =>
  <T>(guard: TG.TypeGuard<T>) =>
  $.applyL
  (new TypeGuard<T.String>(
    self => target => (resolve, reject) => {
      if (
        typeof target === 'string' &&
        guard.guard(parse(target))
      ) {
        resolve(self)
      } else {
        reject(self);
      }
    },
    'Stringified',
    (depth) => ['Stringified', guard.fullTag(depth + 1)]
  ))
  (thisGuard => Object.assign(thisGuard, {
    parse: $.create<(str: T.String) => T>(
      str => {
        let target = parse(str)
        if (guard.guard(target))
          return target;
        throw new Error;
      }
    ),
  }))
);

export {Stringified}
export default Stringified