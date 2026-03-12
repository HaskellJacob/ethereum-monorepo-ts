import * as TypeClass from 'lib/Haskell/TypeClass'
import * as Type from 'lib/Haskell/Type'

let Show = (
  TypeClass.GHC.Show0<'Data.String'>({
    show: string => string,
  })
);
let Eq = (
  TypeClass.Data.Eq0<'Data.String'>({
    equal: string0 => string1 => (
      new Type.Data.Bool(string0.toString() === string1.toString() ? 'True' : 'False')
    )
  })
);

let Data = {
  Eq,
};
let Control = {};
let GHC = {
  Show
};

export {Data, Control, GHC}