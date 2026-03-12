import * as TypeClass from 'lib/Haskell/TypeClass';
import { Kleisli } from 'lib/Haskell/HigherKindedType/Kleisli';
declare let Show: <F0 extends keyof TypeClass.Kind0ToHKT0 | keyof TypeClass.Kind1ToHKT1<any> | keyof TypeClass.Kind2ToHKT2<any, any> | keyof TypeClass.Kind3ToHKT3<any, any, any>, Ts0 extends any[]>(Show0: TypeClass.GHC.Show<F0, Ts0>) => TypeClass.GHC.Show1<"Data.Maybe", TypeClass.HKT<F0, Ts0>>;
declare let Eq: <F0 extends keyof TypeClass.Kind0ToHKT0 | keyof TypeClass.Kind1ToHKT1<any> | keyof TypeClass.Kind2ToHKT2<any, any> | keyof TypeClass.Kind3ToHKT3<any, any, any>, Ts0 extends any[]>(Eq0: TypeClass.Data.Eq<F0, Ts0>) => TypeClass.Data.Eq1<"Data.Maybe", TypeClass.HKT<F0, Ts0>>;
declare let Data: {
    Functor: TypeClass.Data.Functor1<"Data.Maybe", never>;
    Eq: <F0 extends keyof TypeClass.Kind0ToHKT0 | keyof TypeClass.Kind1ToHKT1<any> | keyof TypeClass.Kind2ToHKT2<any, any> | keyof TypeClass.Kind3ToHKT3<any, any, any>, Ts0 extends any[]>(Eq0: TypeClass.Data.Eq<F0, Ts0>) => TypeClass.Data.Eq1<"Data.Maybe", TypeClass.HKT<F0, Ts0>>;
};
declare let Control: {
    Apply: TypeClass.Control.Apply1<"Data.Maybe", never>;
    Applicative: TypeClass.Control.Applicative1<"Data.Maybe", never>;
    Bind: TypeClass.Control.Bind1<"Data.Maybe", never>;
    Monad: TypeClass.Control.Monad1<"Data.Maybe", never>;
    Alternative: <T0>() => TypeClass.Control.Alternative1<"Data.Maybe", T0>;
};
declare let GHC: {
    Show: <F0 extends keyof TypeClass.Kind0ToHKT0 | keyof TypeClass.Kind1ToHKT1<any> | keyof TypeClass.Kind2ToHKT2<any, any> | keyof TypeClass.Kind3ToHKT3<any, any, any>, Ts0 extends any[]>(Show0: TypeClass.GHC.Show<F0, Ts0>) => TypeClass.GHC.Show1<"Data.Maybe", TypeClass.HKT<F0, Ts0>>;
};
declare let Kleisli: {
    Data: {};
    Control: {
        Semigroupoid: TypeClass.Control.Semigroupoid2<"Kleisli Data.Maybe", never, never>;
        Category: TypeClass.Control.Category2<"Kleisli Data.Maybe", never, never>;
    };
    GHC: {};
};
export { Data, Control, GHC, Kleisli };
