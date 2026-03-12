import * as TypeClass from 'lib/Haskell/TypeClass';
declare let Show: <Kind0 extends keyof TypeClass.Kind0ToHKT0 | keyof TypeClass.Kind1ToHKT1<any> | keyof TypeClass.Kind2ToHKT2<any, any> | keyof TypeClass.Kind3ToHKT3<any, any, any>, TS0 extends any[]>(Show0: TypeClass.GHC.Show<Kind0, TS0>) => TypeClass.GHC.Show1<"Data.Monoid.Dual", TypeClass.HKT<Kind0, TS0>>;
declare let Semigroup: <Kind0 extends keyof TypeClass.Kind0ToHKT0 | keyof TypeClass.Kind1ToHKT1<any> | keyof TypeClass.Kind2ToHKT2<any, any> | keyof TypeClass.Kind3ToHKT3<any, any, any>, TS0 extends any[]>(Semigroup0: TypeClass.Data.Semigroup<Kind0, TS0>) => TypeClass.Data.Semigroup1<"Data.Monoid.Dual", TypeClass.HKT<Kind0, TS0>>;
declare let Monoid: <Kind0 extends keyof TypeClass.Kind0ToHKT0 | keyof TypeClass.Kind1ToHKT1<any> | keyof TypeClass.Kind2ToHKT2<any, any> | keyof TypeClass.Kind3ToHKT3<any, any, any>, TS0 extends any[]>(Monoid0: TypeClass.Data.Monoid<Kind0, TS0>) => TypeClass.Data.Monoid1<"Data.Monoid.Dual", TypeClass.HKT<Kind0, TS0>>;
declare let Data: {
    Semigroup: <Kind0 extends keyof TypeClass.Kind0ToHKT0 | keyof TypeClass.Kind1ToHKT1<any> | keyof TypeClass.Kind2ToHKT2<any, any> | keyof TypeClass.Kind3ToHKT3<any, any, any>, TS0 extends any[]>(Semigroup0: TypeClass.Data.Semigroup<Kind0, TS0>) => TypeClass.Data.Semigroup1<"Data.Monoid.Dual", TypeClass.HKT<Kind0, TS0>>;
    Monoid: <Kind0_1 extends keyof TypeClass.Kind0ToHKT0 | keyof TypeClass.Kind1ToHKT1<any> | keyof TypeClass.Kind2ToHKT2<any, any> | keyof TypeClass.Kind3ToHKT3<any, any, any>, TS0_1 extends any[]>(Monoid0: TypeClass.Data.Monoid<Kind0_1, TS0_1>) => TypeClass.Data.Monoid1<"Data.Monoid.Dual", TypeClass.HKT<Kind0_1, TS0_1>>;
};
declare let Control: {};
declare let GHC: {
    Show: <Kind0 extends keyof TypeClass.Kind0ToHKT0 | keyof TypeClass.Kind1ToHKT1<any> | keyof TypeClass.Kind2ToHKT2<any, any> | keyof TypeClass.Kind3ToHKT3<any, any, any>, TS0 extends any[]>(Show0: TypeClass.GHC.Show<Kind0, TS0>) => TypeClass.GHC.Show1<"Data.Monoid.Dual", TypeClass.HKT<Kind0, TS0>>;
};
export { Data, Control, GHC };
