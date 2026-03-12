import { Function1 } from 'lib/Haskell/Type/Data/Function/Function1';
import { Function2 } from 'lib/Haskell/Type/Data/Function/Function2';
import { Function3 } from 'lib/Haskell/Type/Data/Function/Function3';
declare module 'lib/Haskell/TypeClass/HKT' {
    interface Kind1ToHKT1<T0> {
        ['Data.Function1']: Function1<T0>;
        ['Data.Function1 T0']: Function1<T0>;
    }
    interface Kind2ToHKT2<T0, T1> {
        ['Data.Function2']: Function2<T0, T1>;
        ['Data.Function2 T0 T1']: Function2<T0, T1>;
    }
    interface Kind3ToHKT3<T0, T1, T2> {
        ['Data.Function3']: Function3<T0, T1, T2>;
        ['Data.Function3 T0 T1 T2']: Function3<T0, T1, T2>;
    }
}
