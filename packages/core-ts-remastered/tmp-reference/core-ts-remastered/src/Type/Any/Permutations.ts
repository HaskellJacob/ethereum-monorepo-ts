import * as T from 'lib/Type'

type _Permutations<T extends T.Any, U extends T = T> = (
  [T] extends [never] ?
  T.Tuple<[]> :
  T extends T.Any ?
  T.Tuple<[T, ..._Permutations<T.Any.Exclude<U, T>>]> :
  T.Tuple<[]>
);
type Permutations<T extends T.Any> = _Permutations<T>;

export {Permutations}