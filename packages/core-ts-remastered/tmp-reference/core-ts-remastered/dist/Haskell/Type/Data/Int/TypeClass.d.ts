import * as TypeClass from 'lib/Haskell/TypeClass';
declare let Data: {
    Semiring: TypeClass.Data.Semiring0<"Data.Int">;
    Ring: TypeClass.Data.Ring0<"Data.Int">;
    Eq: TypeClass.Data.Eq0<"Data.Int">;
};
declare let Control: {};
declare let GHC: {
    Show: TypeClass.GHC.Show0<"Data.Int">;
    Num: TypeClass.GHC.Num0<"Data.Int">;
};
export { Data, Control, GHC, };
