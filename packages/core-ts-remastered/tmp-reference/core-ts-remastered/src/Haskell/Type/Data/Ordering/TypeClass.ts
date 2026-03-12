import * as TypeClass from 'lib/Haskell/TypeClass'
import {String} from 'lib/Haskell/Type/Data/String'

let Show = TypeClass.GHC.Show0<'Data.Ordering'>({
  show: ordering => (
    ordering.cata({
      LT: () => new String('Ordering.LT'),
      EQ: () => new String('Ordering.EQ'),
      GT: () => new String('Ordering.GT'),
    })
  ),
});

let Data = {};
let Control = {};
let GHC = {
  Show
};

export {Data, Control, GHC}