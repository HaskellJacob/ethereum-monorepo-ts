import * as TG from '@jacob-haskell-curry/core/type-guard'
import TypeGuard from '../deprecated/type-guard/TypeGuard';

let g = TG.Array(TG.Array(TG.String()));
let a = [['235', 'ds'], ['235', 'ds']] as any;

g.asyncGuard(a)(
  a => {
    console.log({a})
  },
  stackTrace => {
    console.log(`${stackTrace.guard}`);
    console.log({stackTrace, path: stackTrace.guard.path()})
  }
)