import * as T from 'lib/type'

type Paths<
  T, 
  D extends T.Int = 10
> = (
  [D] extends [never] ? 
  never : 
  T extends object ?
  { 
    [K in keyof T]-?: (
      [K] | (
        Paths<T[K], T.Int.Prev<D>> extends infer P ?
        P extends [] ? never : T.Tuple.Cons<K, P> : never
      )
    );
  }[keyof T] : 
  []
) extends infer TPaths ? T.Any.Cast<[] | TPaths, [] | T.Object.Key[]> : never;

export {Paths}