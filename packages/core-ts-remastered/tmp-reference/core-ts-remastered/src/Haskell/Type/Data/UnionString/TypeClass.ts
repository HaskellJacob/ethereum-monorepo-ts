import * as TypeClass from 'lib/Haskell/TypeClass'

let Show = TypeClass.GHC.Show0<'Data.UnionString'>({
  show: string => string,
});

let Data = {};
let Control = {};
let GHC = {
  Show
};

export {Data, Control, GHC}