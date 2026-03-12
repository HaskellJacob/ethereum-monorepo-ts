import * as T from 'lib/type'

type Leaves<
  T, 
  D extends T.Int = 10
> =
  [D] extends [never] ? 
  never : 
  T extends object ?
  { 
    [K in keyof T]-?: T.Tuple.Cons<K, Leaves<T[K], T.Int.Prev<D>>> 
  }[keyof T] : 
  [];

export {Leaves}
export default Leaves;