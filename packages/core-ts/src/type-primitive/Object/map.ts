import * as T from 'lib/type'

let map: (
  <K extends keyof T.Any, V>(obj: T.Object.Record<K, V>) => 
  <U>(f: (value: V, key: K) => U) =>
  T.Object.Record<K, U>
);
map = <K extends keyof T.Any, V>(obj: T.Object.Record<K, V>) => <U>(f: (value: V, key: K) => U) => {
  let newObj = {} as T.Object.Record<K, U>;
  for (let k in obj) {
    newObj[k] = f(obj[k], k);
  }
  return newObj;
};

export {map}