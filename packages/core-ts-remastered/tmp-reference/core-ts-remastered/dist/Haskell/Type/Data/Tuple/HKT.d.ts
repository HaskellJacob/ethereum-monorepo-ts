import { Tuple } from 'lib/Haskell/Type/Data/Tuple/Tuple';
declare module 'lib/Haskell/TypeClass/HKT' {
    interface Kind2ToHKT2<T0, T1> {
        ['Data.Tuple']: Tuple<T0, T1>;
        ['Data.Tuple T0 T1']: Tuple<T0, T1>;
    }
    interface Kind2ToHKT2<T0, T1> {
        ['Data.Tuple T1 T0']: Tuple<T1, T0>;
    }
}
