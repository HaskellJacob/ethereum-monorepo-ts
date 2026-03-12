import * as TypeClass from 'lib/Haskell/TypeClass'
import {String} from 'lib/Haskell/Type/Data/String'

let Show = TypeClass.GHC.Show0<'Data.Bool'>({
  show: bool => (
    bool.cata({
      True: () => new String('Bool.True'),
      False: () => new String('Bool.False'),
    })
  ),
});

let Data = {};
let Control = {};
let GHC = {
  Show
};

export {Data, Control, GHC}