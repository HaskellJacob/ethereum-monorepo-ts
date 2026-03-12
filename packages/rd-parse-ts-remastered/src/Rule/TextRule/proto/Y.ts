import {T, $} from '@jacob-haskell-curry/core'
import {Rule} from '@jacob-haskell-curry/rd-parse/Rule/TextRule/proto/TextRule'

interface X<A> {
	(x: X<A>): A;
}

let Y: (
  (_: typeof Rule) =>
  <TRule extends Rule>(gen: (f: TRule) => TRule) => TRule
);
Y = (
  Rule =>
  <TRule extends Rule>(gen: (f: TRule) => TRule) => {
    let xx: TRule;
    return 0 ||
    (x => x(x))(
      $.create<X<TRule>>(x => (
        xx = new Rule('...', (...state) => x(x).fn(...state)) as TRule,
        gen(xx)
      ))
    );
  }
);

export {X, Y}