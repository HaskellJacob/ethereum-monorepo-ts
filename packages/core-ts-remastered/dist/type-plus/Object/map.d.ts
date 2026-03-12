import * as T from '@jacob-haskell-curry/core/type';
declare let map: <TKey extends T.Object.Key, TValue>(obj: T.Object.Record<TKey, TValue>) => <TNewValue>(f: (value: TValue, key: TKey) => TNewValue) => T.Object.Record<TKey, TNewValue>;
export { map };
export default map;
