import * as TypeClass from 'lib/Haskell/TypeClass'
import * as Type from 'lib/Haskell/Type'
import * as U from 'lib/Util'

let Show = (
  TypeClass.GHC.Show0<'Data.Int'>({
    show: int => (
      U.apply(new Type.Data.String(`${int.unwrap()}`))
      (U.apply_(rhs => new Type.Data.String('(Int ').concat(rhs)))
      (U.apply_(lhs => lhs.concat(new Type.Data.String(')'))))
      (_ => _)
    ),
  })
);
let Semiring = (
  TypeClass.Data.Semiring0<'Data.Int'>({
    add: _ => Type.Data.Int.add(_),
    mul: _ => Type.Data.Int.mul(_),
    one: () => Type.Data.Int.one(),
    zero: () => Type.Data.Int.zero(),
  })
);
let Ring = (
  TypeClass.Data.Ring0<'Data.Int'>({
    ...Semiring,
    negate: _ => Type.Data.Int.negate(_),
  })
);
let Num = (
  TypeClass.GHC.Num0<'Data.Int'>({
    ...Ring,
    abs: _ => Type.Data.Int.abs(_),
    signum: _ => Type.Data.Int.signum(_),
  })
);
let Eq = (
  TypeClass.Data.Eq0<'Data.Int'>({
    equal: int0 => int1 => (
      new Type.Data.Bool(int0.unwrap() == int1.unwrap() ? 'True' : 'False')
    )
  })
);

let Data = {
  Semiring, 
  Ring,
  Eq,
};
let Control = {};
let GHC = {
  Show,
  Num,
};

export {
  Data,
  Control,
  GHC,
}