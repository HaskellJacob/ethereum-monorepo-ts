import {Vector, VectorSymbols as _} from 'lib/DataStructure/Vector/Vector'
import * as T from 'lib/Type'
import * as U from 'lib/Util'
import * as P from 'lib/Primitive'

interface VectorES6<TValue = T.Any> extends Vector<TValue> {}
/* deprecated
class VectorAlias<TValue> {
  constructor(array?: TValue[]) {
    return new (Vector<TValue>())(array);
  }
}
*/
class VectorES6<TValue> {
  constructor(array: TValue[] = []) {
    this[_.Vector] = true;
    this[_.TValue] = U.placeholder();
    this[_.array] = array;
    Object.defineProperty(this, 'length', {
      get: function (this: Vector<TValue>) {
        return this[_.array].length;
      },
      set: function (this: Vector<TValue>, length: number) {
        if (length < 0) {
          length = 0;
        }
        return this[_.array].length = length;
      },
    });
  }
}
P.Object.deepMerge(VectorES6.prototype, Vector().prototype);

interface VectorES6Proxy<TValue = T.Any> extends Vector<TValue> {}
class VectorES6Proxy<TValue> {
  constructor(array: TValue[] = []) {
    return new Proxy(new VectorES6(array), {
      get: (target, prop) => {
        let index: number;
        if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
          return target[_.array][index];
        }
        return target[prop];
      },
      set: (target, prop, value) => {
        let index: number;
        if (typeof prop === 'string' && !isNaN(index = parseInt(prop))) {
          target[_.array][index] = value;
          return true;
        }
        target[prop] = value;
        return true;
      }
    })
  }
}
P.Object.deepMerge(VectorES6Proxy.prototype, Vector().prototype);

export * from 'lib/DataStructure/Vector/Vector'
export {VectorES6Proxy as VectorES6}
