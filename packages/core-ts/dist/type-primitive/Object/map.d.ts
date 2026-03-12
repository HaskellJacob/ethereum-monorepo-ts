import * as T from 'lib/type';
declare let map: (<K extends keyof T.Any, V>(obj: T.Object.Record<K, V>) => <U>(f: (value: V, key: K) => U) => T.Object.Record<K, U>);
export { map };
