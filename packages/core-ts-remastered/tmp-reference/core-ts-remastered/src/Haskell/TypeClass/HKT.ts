import * as T from 'lib/Type'

interface Kind0ToHKT0 {}
type Kind0 = keyof Kind0ToHKT0;
type HKT0<F extends Kind0> = Kind0ToHKT0[F];

interface Kind1ToHKT1<T0> {}
type Kind1 = keyof Kind1ToHKT1<T.Any>;
type HKT1<F extends Kind1, T0> = Kind1ToHKT1<T0>[F];

interface Kind2ToHKT2<T0, T1> {}
type Kind2 = keyof Kind2ToHKT2<T.Any, T.Any>;
type HKT2<F extends Kind2, T0, T1> = Kind2ToHKT2<T0, T1>[F];

interface Kind3ToHKT3<T0, T1, T2> {}
type Kind3 = keyof Kind3ToHKT3<T.Any, T.Any, T.Any>;
type HKT3<F extends Kind3, T0, T1, T2> = Kind3ToHKT3<T0, T1, T2>[F];

type Kind<N extends 0 | 1 | 2 | 3 = 0> = (
  N extends 0 ?
  Kind0 | Kind1 | Kind2 | Kind3 :
  N extends 1 ?
  Kind1 | Kind2 | Kind3 :
  N extends 2 ?
  Kind2 | Kind3 :
  N extends 3 ?
  Kind3 :
  never
);
type HKT<F extends Kind = Kind, Ts extends T.Tuple = T.Tuple> = (
  F extends Kind0 ?
  HKT0<F> :
  F extends Kind1 ?
  HKT1<F, Ts[0]> :
  F extends Kind2 ?
  HKT2<F, Ts[0], Ts[1]> :
  F extends Kind3 ?
  HKT3<F, Ts[0], Ts[1], Ts[2]> :
  never
);

declare module 'lib/Haskell/TypeClass/HKT' {
  /* example
  interface Kind0ToHKT0 {
    ['Kind0']: [];
  }
  interface Kind1ToHKT1<T0> {
    ['Kind1']: [T0];
  }
  interface Kind2ToHKT2<T0, T1> {
    ['Kind2']: [T0, T1];
    ['Kind3']: [T1, T0];
  }
  */
}

export {
  Kind0ToHKT0, Kind0, HKT0,
  Kind1ToHKT1, Kind1, HKT1,
  Kind2ToHKT2, Kind2, HKT2,
  Kind3ToHKT3, Kind3, HKT3,
  Kind, HKT,
}