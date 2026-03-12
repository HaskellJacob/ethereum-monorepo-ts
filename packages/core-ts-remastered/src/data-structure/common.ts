import * as T from 'lib/type'
import * as $ from 'lib/$1'

interface CallMethod<
  TPublicCall extends T.Function,
  TInternalCall extends T.Function
> {
  <TInternalTag extends '_' | '_dynamic' | '_static' = never>(internalTag?: TInternalTag):
  [TInternalTag] extends [never] ?
  TPublicCall :
  TInternalCall
}

let callMethod: (Class: $.Class, _: [internalKeys: T.Any][0]) => (internalTag?: '_' | '_dynamic' | '_static') => (key: T.Any) => [fn: T.Any][0];
callMethod = (
  (Class, _) =>
  function (this, tag) {
    if (typeof tag === 'undefined') {
      return key => {
        let method = Class.prototype[key];
        if (typeof method === 'function')
          return method.bind(this);
        throw new Error;
      }
    } else if (tag === '_' || tag === '_dynamic') {
      return key => {
        let value = this[_[key]];
        if (typeof value === 'function')
          return value.bind(this);
        return value;
      };
    } else if (tag === '_static') {
      return key => {
        let value = Class.prototype[_[key]];
        if (typeof value === 'function')
          return value.bind(this);
        return value;
      };
    }
    throw new Error;
  }
);

export {
  CallMethod,
  callMethod,
}