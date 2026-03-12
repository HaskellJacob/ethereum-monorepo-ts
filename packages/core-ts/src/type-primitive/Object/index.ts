import * as T from 'lib/type'
import * as fn from 'lib/type-primitive/Object/function'

let $Object = fn.assign(
  <T extends T.Object>(value: T): T.Object<T> => {
    return value;
  },
  fn.shallowMerge(fn, {})
);

export {$Object as Object}