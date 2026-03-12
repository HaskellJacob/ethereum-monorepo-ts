import { Maybe } from 'lib/Haskell/Type/Data/Maybe/Maybe';
import { Kleisli } from 'lib/Haskell/HigherKindedType/Kleisli';
declare module 'lib/Haskell/TypeClass/HKT' {
    interface Kind1ToHKT1<T0> {
        ['Data.Maybe']: Maybe<T0>;
        ['Data.Maybe T0']: Maybe<T0>;
    }
    interface Kind2ToHKT2<T0, T1> {
        ['Kleisli Data.Maybe']: Kleisli<'Data.Maybe', [never], T0, T1>;
    }
}
