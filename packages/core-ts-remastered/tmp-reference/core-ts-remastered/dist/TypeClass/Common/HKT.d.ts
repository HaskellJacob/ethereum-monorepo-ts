import * as T from 'lib/Type';
interface Kind0ToHKT0 {
}
declare type Kind0 = keyof Kind0ToHKT0;
declare type HKT0<URI extends Kind0> = Kind0ToHKT0[URI];
interface Kind1ToHKT1<T0> {
}
declare type Kind1 = keyof Kind1ToHKT1<T.Any>;
declare type HKT1<URI extends Kind1, T0> = Kind1ToHKT1<T0>[URI];
interface Kind2ToHKT2<T0, T1> {
}
declare type Kind2 = keyof Kind2ToHKT2<T.Any, T.Any>;
declare type HKT2<URI extends Kind2, T0, T1> = Kind2ToHKT2<T0, T1>[URI];
declare type Kind = Kind1 | Kind1 | Kind2;
declare type HKT<TKind extends Kind, T0, T1> = ({
    0: HKT0<TKind>;
    1: HKT1<TKind, T0>;
    2: HKT2<TKind, T0, T1>;
    3: never;
}[TKind extends Kind0 ? 0 : TKind extends Kind1 ? 1 : TKind extends Kind2 ? 2 : 3]);
export { Kind0ToHKT0, Kind0, HKT0, Kind1ToHKT1, Kind1, HKT1, Kind2ToHKT2, Kind2, HKT2, Kind, HKT, };
