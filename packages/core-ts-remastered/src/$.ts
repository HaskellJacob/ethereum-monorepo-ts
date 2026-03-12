import * as $T from 'lib/type-primitive'
import * as TG from 'lib/type-guard'

let T = $T.Object.assign($T, {
  G: TG,
});

export * from 'lib/common'
export * from 'lib/compose'
export * from 'lib/if'
export * from 'lib/Y'
import {FunctionPlus as Function} from 'lib/Function'
export {Function}
export * from 'lib/Tag'
export * from 'lib/Constructor'
export * from 'lib/Class'
export * from 'lib/Mixin'
export * from 'lib/StrictWeakOrdering'
export * from 'lib/Thunk'
export * from 'lib/Iterator'
export * from 'lib/Range'
export * from 'lib/FiniteInt'
export * from 'lib/InfiniteInt'
export * as Error from 'lib/Error'
export {
  T
}