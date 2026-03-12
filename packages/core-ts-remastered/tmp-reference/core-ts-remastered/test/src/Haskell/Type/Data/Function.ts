import * as Type from 'lib/Haskell/Type'
import * as U from 'lib/Util'

U.apply(new (Type.Data.Function3<1, 2, 3>())(a => b => (a + b) as 3).reduce(1))
(U.apply_(lhs => lhs.compose(new (Type.Data.Function2<4, 2>())(a => (a - 2) as 2))))
(U.apply_(_ => _.apply(4)))
(console.log)