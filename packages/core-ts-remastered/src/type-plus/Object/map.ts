import * as T from '@jacob-haskell-curry/core/type'

let map:
  <TKey extends T.Object.Key, TValue>(obj: T.Object.Record<TKey, TValue>) => 
  <TNewValue>(f: (value: TValue, key: TKey) => TNewValue) =>
  T.Object.Record<TKey, TNewValue>;
map = 
  <TKey extends T.Object.Key, TValue>(obj: T.Object.Record<TKey, TValue>) => 
  <TNewValue>(f: (value: TValue, key: TKey) => TNewValue) => {
    let newObj = {} as T.Object.Record<TKey, TNewValue>;
    for (let k in obj) {
      newObj[k] = f(obj[k], k);
    }
    return newObj;
  };

export {map}
export default map;