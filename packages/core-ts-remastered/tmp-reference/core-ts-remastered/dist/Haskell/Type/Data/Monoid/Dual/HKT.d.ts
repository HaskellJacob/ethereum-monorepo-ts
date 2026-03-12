import { Dual } from 'lib/Haskell/Type/Data/Monoid/Dual/Dual';
declare module 'lib/Haskell/TypeClass/HKT' {
    interface Kind1ToHKT1<T0> {
        ['Data.Monoid.Dual']: Dual<T0>;
        ['Data.Monoid.Dual T0']: Dual<T0>;
    }
}
