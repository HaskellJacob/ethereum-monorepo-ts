import * as T from 'lib/Type'
import * as P from 'lib/Primitive'
import * as U from 'lib/Util'
import * as C from 'lib/Common'
import {Cata} from 'lib/Haskell/Type/Common'

interface ListSymbols {
  readonly List: unique symbol;
  readonly Cons: unique symbol;
  readonly Nil: unique symbol;
}