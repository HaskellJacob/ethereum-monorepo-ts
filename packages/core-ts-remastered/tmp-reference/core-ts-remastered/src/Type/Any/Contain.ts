import * as T from 'lib/Type'

/*type Contain<T extends T.Any, U extends T.Any> = (
  [U] extends [never] ?
  0 :
  [T] extends [never] ?
  1 :
  U extends T.Any ? 
  T.Any.Extend<U, T> : 
  0
);*/
type Contain<T extends T.Any, U extends T.Any> = (
  [U] extends [never] ?
  0 :
  [T] extends [never] ?
  1 :
  U extends T.Any ? 
  (
    1 extends (
      T extends T.Any ?
      T.Any.Extend<T, U> :
      0
    ) ? 1 : 0
  ) : 
  0
);

export {Contain}

type A = 1|2|3;
type B = (
  {
    [K in A]: [K]
  }[A]
);