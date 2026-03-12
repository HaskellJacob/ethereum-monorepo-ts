import {T, $} from '@jacob-haskell-curry/core'
import {Rule} from '@jacob-haskell-curry/rd-parse/Rule/TextRule/proto/TextRule'

interface X_<A> {
	(x: X_<A>, i: T.Int): A;
}

let Y_: (
  (_: typeof Rule) =>
  <TRule extends Rule>(gen: (f: TRule, i: T.Int) => TRule) => TRule
);
Y_ = (
  Rule =>
  <TRule extends Rule>(gen: (f: TRule, i: T.Int) => TRule) => {
    let xx: TRule;
    return 0 ||
    (x => x(x, 0))(
      $.create<X_<TRule>>((x, i) => (
        xx = new Rule('...', (...state) => x(x, i + 1).fn(...state)) as TRule,
        gen(xx, i)
      ))
    );
  }
);

export {X_, Y_}