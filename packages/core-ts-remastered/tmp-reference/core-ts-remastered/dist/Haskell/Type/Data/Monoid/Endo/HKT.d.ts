import { Endo } from 'lib/Haskell/Type/Data/Monoid/Endo/Endo';
declare module 'lib/Haskell/TypeClass/HKT' {
    interface Kind1ToHKT1<T0> {
        ['Data.Monoid.Endo']: Endo<T0>;
        ['Data.Monoid.Endo T0']: Endo<T0>;
    }
}
