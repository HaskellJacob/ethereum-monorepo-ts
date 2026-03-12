import { T, $ } from '@packages/core';
import {Rule} from 'lib/StringParser/Rule'

let {
  Char,
  NotChar,
  EOF,
  Terminator,
  Optional,
  Any,
  All,
  Capture,
  Before,
  After,
  Plus,
  Star,
  Ignore,
  GlobalIgnore,
  Constant,
  Rename,
  Map,
  Repeat,
  Repeat_n,
  Repeat_n0_n1,
  Placeholder,
  Placeholder_0,
} = Rule;

interface BaseRule {
  name: T.String;
  args: T.Any[];
  parent: BaseRule | null;
  children: BaseRule[];
}
interface CharRule extends BaseRule {
  name: 'Char';
  args: [literal: T.String];
}
type RuleUnion = CharRule;
type RuleName = RuleUnion['name'];
type FromRuleName<TName extends RuleName> = RuleUnion extends T.Any ? RuleUnion['name'] extends TName ? RuleUnion : never : never;
type RuleArgs<TName extends RuleName> = RuleUnion extends T.Any ? RuleUnion['name'] extends TName ? RuleUnion['args'] : never : never;
let BaseRule = <TName extends RuleName>(name: TName, ...args: RuleArgs<TName>): FromRuleName<TName> => ({
  name,
  args,
  parent: null,
  children: [],
} as BaseRule as FromRuleName<TName>);

let Space = <T0 = T.Any>() => (
  $.applyL
  (Plus(Char<T0>(" \t\n\r")))
  (_ => Rename('Space')(_))
);

let CharRule: <T0 = T.Any>() => Rule<T0, CharRule>;
CharRule = (
  <T0>() =>
  All(
    //Constant<T0>(`Char(\"`),
    Capture(Plus(NotChar(`\"`)), t => BaseRule('Char', t)),
    Constant(`\")`)
  )
);

let UnionRule: <T0 = T.Any>() => Rule<T0, CharRule>;
UnionRule = <T0>() => Any(CharRule<T0>());

let str = `(
Char("yo \n man")
)`;

let ast = (
  Rule.parse(
    GlobalIgnore(
      Any(
        Space(),
      )
    )(
      All(
        Constant('('),
        UnionRule(),
        Constant(')')
      )
    ),
    str,
    null
  )
);

console.log(JSON.stringify({ast}, null, 2));