import * as TypeClass from 'lib/Haskell/TypeClass';
declare let Control: {
    Semigroupoid: TypeClass.Control.Semigroupoid2<"Data.Function2", never, never>;
    Category: TypeClass.Control.Category2<"Data.Function2", never, never>;
    Arrow: TypeClass.Control.Arrow2<"Data.Function2", never, never>;
};
export { Control };
