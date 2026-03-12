import * as T from 'lib/type'

type Paths<T, D extends T.Int = 10> = (
  [D] extends [never] ? 
  never :
  T extends object ?
  { 
    [K in keyof T]-?: (
      K extends T.Key ?
      `${K}` | T.Key.Join<K, Paths<T[K], T.Int.Prev[D]>>
      : never
    );
  }[keyof T] : 
  ""
);

export {Paths}