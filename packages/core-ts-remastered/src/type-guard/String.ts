import * as T from '@jacob-haskell-curry/core/type'
import {TypeGuard} from '@jacob-haskell-curry/core/type-guard/TypeGuard'

let String = (function () {
  let String = (
    () =>
    new TypeGuard<T.String>(
      self => target => (resolve, reject) => {
        if (typeof target === 'string') {
          resolve(self);
        } else {
          reject(self, new Error(`String is required.`));
        }
      },
      'String',
      depth => ['String']
    )
  );
  let String_ = (
    <T extends T.String>(str: T) =>
    new TypeGuard<T>(
      self => target => (resolve, reject) => {
        if (
          String().guard(target) &&
          target === str
        ) {
          resolve(self);
        } else {
          reject(self, new Error(`String "${str}" is required.`));
        }
      },
      'String',
      depth => ['String']
    )
  );
  return Object.assign(String, {
    _: String_,
  })
})();

export {String}
export default String