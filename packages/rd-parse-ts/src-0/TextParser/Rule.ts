import {
  T,
  $
} from '@packages/core'

interface RuleInternalKeys {
  readonly Rule: unique symbol;
}
const RuleInternalKeys = {
  Rule: Symbol(),
} as RuleInternalKeys;
let _ = RuleInternalKeys;
type _ = typeof _;

declare namespace Rule {
  interface Class {
    new <T0 = T.Any, T1 = T.Any>(id: T.String, f: Rule.Reducer<T0, T1>, childRules?: Rule[]): Rule<T0, T1>;
    parse: typeof parse;
    stringify: typeof stringify;
    alias: typeof alias;
    Y: typeof Y;
    Char: typeof Char;
    NotChar: typeof NotChar;
    EOF: typeof EOF;
    Terminator: typeof Terminator;
    Optional: typeof Optional;
    Any: typeof Any;
    All: typeof All;
    Capture: typeof Capture;
    Before: typeof Before;
    After: typeof After;
    Alias: typeof Alias;
    Define: typeof Define;
    Rename: typeof Rename;
    Node: typeof Node;
    Plus: typeof Plus;
    Star: typeof Star;
    Ignore: typeof Ignore;
    GlobalIgnore: typeof GlobalIgnore;
    Constant: typeof Constant;
    Map: typeof Map;
    Repeat_n: typeof Repeat_n;
    Repeat_n0_n1: typeof Repeat_n0_n1;
    Placeholder_0: typeof Placeholder_0;
    Placeholder_1: typeof Placeholder_1;
    Placeholder_n: typeof Placeholder_n;
  }
}

let Rule = (function () {
  let Rule: new <T0 = T.Any, T1 = T.Any>(id: T.String, f: Rule.Reducer<T0, T1>, childRules?: Rule[]) => Rule<T0, T1>;
  Rule = $.Constructor(function <T0, T1>(this: Rule<T0, T1>, id: T.String, f: Rule.Reducer<T0, T1>, childRules?: Rule[]) {
    let rule = newRule(id, f);
    if (childRules) {
      childRules.forEach(childRule => {
        childRule.parentRule = rule;
        rule.childRules.push(childRule);
      });
    }
    return rule;
  });
  return Rule;
})() as Rule.Class;

interface Rule<T0 = T.Any, T1 = T0> {}
interface Rule<T0, T1> extends Rule.Reducer<T0, T1> {
  [_.Rule]: true;
  id: T.String;
  parentRule: Rule | null;
  childRules: Rule[];
}
declare namespace Rule {
  type T0<TRule> = TRule extends Rule<infer T0, any> ? T0 : never;
  type T1<TRule> = TRule extends Rule<any, infer T1> ? T1 : never;
  interface Reducer<T0, T1> {
    (text: T.String, state: T0, $: Rule.Context): [text: T.String, state: T1, $: Rule.Context] | null;
  }
  interface Context {
    ignoreRules: Rule[];
  }
}

let errorStack: [rules: Rule[], text: string, state: any, $: Rule.Context] | null = null;

let newRule = (
  <T0 = T.Any, T1 = T.Any>(id: T.String, f: Rule.Reducer<T0, T1>):
  Rule<T0, T1> => {
    let Rule = (function (): Rule.Reducer<T0, T1> {
      return (text, state, $) => (
        ($.ignoreRules.length == 0) ?
        f(text, state, $) :
        (function () {
          let didIgnore = true;
          while (didIgnore) {
            didIgnore = false;
            for (let i = 0, n = $.ignoreRules.length; i ^ n; i++) {
              let ignoreRule = $.ignoreRules[i];
              let r = ignoreRule(text, state, {ignoreRules: []});
              if (r) {
                text = r[0];
                state = r[1];
                didIgnore = true;
                break;
              }
            }
          }
          return f(text, state, $);
        })()
      );
    })() as Rule<T0, T1>;
    Rule[_.Rule] = true;
    Rule.id = id;
    Rule.parentRule = null;
    Rule.childRules = [];
    return Rule;
  }
);

newRule =
  $.applyL(newRule)
  (newRule => (id, f) => {
    let rule = newRule(id, (text, state, $) => {
      let r = f(text, state, $);
      if (r) {
        return r;
      }
      if (!errorStack || text.length < errorStack[1].length) {
        let rules: Rule[] = [];
        let parentRule = rule;
        while (parentRule.parentRule) {
          rules.push(parentRule);
          if (parentRule.parentRule)
            parentRule = parentRule.parentRule;
          else
            break;
        }
        rules.push(parentRule);
        if (!errorStack || rules.length > errorStack[0].length)
          errorStack = [rules, text, state, $];
        errorStack[1] = text;
        errorStack[2] = state;
        errorStack[3] = $;
      }
      return r;
    });
    return rule;
  });

interface X<A> {
	(x: X<A>): A;
}

let Y: <TRule extends Rule>(gen: (f: TRule) => TRule) => TRule;
Y = <TRule extends Rule>(gen: (f: TRule) => TRule) => {
  let xx: TRule;
  return 0 ||
  (x => x(x))(
    $.create<X<TRule>>(x => (
      xx = new Rule('...', (...as) => x(x)(...as)) as TRule,
      gen(xx)
    ))
  );
};

interface X_<A> {
	(x: X_<A>, i: T.Int): A;
}

let Y_: <TRule extends Rule>(gen: (f: TRule, i: T.Int) => TRule) => TRule;
Y_ = <TRule extends Rule>(gen: (f: TRule, i: T.Int) => TRule) => {
  let xx: TRule;
  return 0 ||
  (x => x(x, 0))(
    $.create<X_<TRule>>((x, i) => (
      xx = new Rule('...', (...as) => x(x, i + 1)(...as)) as TRule,
      gen(xx, i)
    ))
  );
};

let Char = (
  (alphabet: string) =>
  <T0 = T.Any>():
  Rule<T0> =>
  new Rule(`Char("${alphabet}")`, (text, state, $) => (
    (text.length > 0 && alphabet.indexOf(text.charAt(0)) > -1) ? 
    [text.substr(1), state, $] : 
    null
  ))
);

let NotChar = (
  (alphabet: string) =>
  <T0 = T.Any>():
  Rule<T0> =>
  new Rule(`NotChar("${alphabet}")`, (text, state, $) => (
    (text.length > 0 && alphabet.indexOf(text.charAt(0)) == -1) ? 
    [text.substr(1), state, $] : 
    null
  ))
);

let EOF = (
  <T0 = T.Any>():
  Rule<T0> =>
  new Rule('EOF', (text, state, $) => (
    (text === "") ? [text, state, $] : null
  ))
);

let Terminator = (
  <T0 = T.Any>():
  Rule<T0> =>
  new Rule('Terminator', (text, state, $) => (
    ['', state, $]
  ))
);

let Optional = (
  <T0, T1>(rule: Rule<T0, T1>):
  Rule<T0, T0 | T1> =>
  new Rule<T0, T0 | T1>('Optional', (text, state, $) => (
    rule(text, state, $) || [text, state, $]
  ), [rule])
);

function Any<TRules extends Rule[]>(...rules: TRules): (
  /*
  [T.Any.ForbidUnion<Rule.T0<TRules[number]>>] extends [never] ?
  never :
  */
  Rule<Rule.T0<TRules[number]>, Rule.T1<TRules[number]>>
);
function Any(...rules: Rule[]): Rule {
  return 0 ||
  new Rule('Any', (text, state, $) => {
    let r: [text: string, state: any, $: Rule.Context] | null = null;
    for (let i = 0, n = rules.length; i ^ n; i++) {
      let rule = rules[i];
      r = rule(text, state, $);
      if (r) return r;
    }
    return r;
  }, rules);
}

function All<T0, T1, T2, T3, T4, T5>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>, rule4: Rule<T4, T5>): Rule<T0, T5>;
function All<T0, T1, T2, T3, T4>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>): Rule<T0, T4>;
function All<T0, T1, T2, T3>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>): Rule<T0, T3>;
function All<T0, T1, T2>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>): Rule<T0, T2>;
function All(...rules: Rule[]): Rule {
  return 0 ||
  new Rule('All', (text, state, $) => {
    let r: [text: string, state: any, $: Rule.Context] | null = null;
    for (let i = 0, n = rules.length; i ^ n; i++) {
      let rule = rules[i];
      r = rule(text, state, $);
      if (!r) return r;
      text = r[0];
      state = r[1];
    }
    return [text, state, $];
  }, rules);
}

let Capture = (
  <T0, T1, T2>(rule: Rule<T0, T1>, hook: (text: string, state: T1) => [state: T2][0]):
  Rule<T0, T2> =>
  new Rule('Capture', (text, state, $) => {
    let r = rule(text, state, $);
    if (r) {
      let [t, s] = r;
      return [t, hook(text.substr(0, text.length - t.length), s), $];
    }
    return r;
  }, [rule])
);

let Before = (
  <T0, T1, T2>(rule: Rule<T1, T2>, hook: (state: T0) => [state: T1][0]):
  Rule<T0, T2> =>
  new Rule('Before', (text, state, $) => (
    rule(text, hook(state), $)
  ), [rule])
);

let After = (
  <T0, T1, T2>(rule: Rule<T0, T1>, hook: (state: T0, newState: T1) => [state: T2][0]):
  Rule<T0, T2> =>
  new Rule('After', (text, state, $) => {
    let r = rule(text, state, $);
    if (r) {
      return [r[0], hook(state, r[1]), $];
    }
    return r;
  }, [rule])
);

let Node = (
  (id: T.String, childRules: Rule[] = []) =>
  <T0>(): 
  Rule<T0> =>
  new Rule(id, (..._) => _, childRules)
);
declare namespace Rule {
  interface Alias {
    <T0, T1>(rule: Rule<T0, T1>): [aliasRule: Rule<T0, T1>][0];
  }
}
let alias = (
  (id: T.String, childRules: Rule[] = []):
  Rule.Alias =>
  rule => new Rule(id, rule, childRules)
);
let Alias = (
  (ruleAlias: Rule.Alias) =>
  <T0, T1>(rule: Rule<T0, T1>):
  Rule<T0, T1> =>
  new Rule('Alias', rule, [ruleAlias(rule), rule])
);
let Define = (
  (ruleAlias: Rule.Alias) =>
  <T0, T1>(rule: Rule<T0, T1>):
  Rule<T0, T1> =>
  new Rule('Define', rule, [ruleAlias(rule), rule])
);
let Rename = (
  (ruleAlias: Rule.Alias) =>
  <T0, T1>(rule: Rule<T0, T1>):
  Rule<T0, T1> => {
    let newRule: Rule<T0, T1>;
    newRule = ruleAlias(rule);
    rule.parentRule = newRule;
    return newRule;
  }
);

let Plus = (
  <T0>(rule: Rule<T0>):
  Rule<T0> =>
  Define(alias('Plus', [rule]))(
    Y(Plus => (
      //Plus.id = '...',
      Any(All(rule, Plus), rule)
    ))
  )
);

let Star = (
  <T0, T1>(rule: Rule<T0, T1>):
  Rule<T0, T0 | T1> =>
  Define(alias('Star', [rule]))(
    Optional(Plus(rule as Rule<T0 | T1>))
  )
);

let Ignore = (
  <T0>(ignoreRule: Rule<T0>) => 
  <T1>(rule: Rule<T0, T1>):
  Rule<T0, T1> =>
  Rename(alias('Ignore', [ignoreRule, rule]))(
    Y(Ignore => (
      Any(All(ignoreRule, Ignore), rule)
    ))
  )
);

let GlobalIgnore = (
  (ignoreRule: Rule) => 
  <T0, T1>(rule: Rule<T0, T1>):
  Rule<T0, T1> =>
  Rename(alias('GlobalIgnore', [ignoreRule, rule]))(
    new Rule(rule.id, (text, state, $) => (
      rule(text, state, {...$, ignoreRules: $.ignoreRules.concat([ignoreRule])})
    ))
  )
);

let Constant = (
  (str: string) => 
  <T0 = T.Any>():
  Rule<T0> =>
  new Rule(`Constant("${str}")`, (text, state, $) => (
    (text.substr(0, str.length) === str) ? 
    [text.substr(str.length), state, $] : 
    null
  ))
);

let Map = (
  <T0, T1, T2>
  ( rule: Rule<T0, T1>,
    f: (text: T.String, state: T1, $: Rule.Context) => [text: T.String, state: T2, $: Rule.Context] | null): 
  Rule<T0, T2> =>
  new Rule('Map', (text, state, $) => {
    let r0 = rule(text, state, $);
    if (r0) {
      let r1 = f(...r0);
      return r1;
    }
    return null;
  }, [rule])
);

let Repeat_n = (
  (n: T.Int) => 
  <T0>(rule: Rule<T0>):
  Rule<T0> =>
  Rename(alias(`Repeat_n(${n})`, [rule]))(
    Y_((Repeat, i) => (
      i + 1 < n ?
      All(rule, Repeat) :
      rule
    ))
  )
);

let Repeat_n0_n1 = (
  (n0: T.Int, n1: T.Int) => 
  <T0>(rule: Rule<T0>):
  Rule<T0> =>
  Rename(alias(`Repeat_n0_n1(${n0},${n1})`, [rule]))(
    Y_((Repeat, i) => (
      (i + 1 < n0) ?
      All(rule, Repeat) :
      (i + 1 < n1) ?
      Any(All(rule, Repeat), rule) :
      rule
    ))
  )
);

let Placeholder_0 = (
  <T0 = T.Any>():
  Rule<T0> =>
  new Rule('Placeholder(0)', (..._) => _)
);

let Placeholder_1 = (
  <T0 = T.Any>():
  Rule<T0> =>
  new Rule('Placeholder(1)', (text, state, $) => [text.substring(1), state, $])
);

let Placeholder_n = (
  (n: T.Int) =>
  <T0 = T.Any>():
  Rule<T0> =>
  Rename(alias(`Placeholder(${n})`))(
    Repeat_n(n)(Placeholder_1())
  )
);

let parse = (
  <T0, T1>(Grammar: Rule<T0, T1>, text: string, state: T0):
  T1 => {
    let r = Grammar(text, state, {ignoreRules: []});
    if (r) {
      return r[1];
    }
    let showErrorStack = () => {
      if (errorStack) {
        let [rules, ...args] = errorStack;
        console.error(JSON.stringify([rules.map(stringify), ...args], null, 2));
      }
    }
    showErrorStack();
    errorStack = null;
    throw new Error('The text cannot be parsed.');
  }
);

let stringify = (
  (rule: Rule):
  T.String => {
  let {childRules/* = []*/} = rule;
    if (childRules.length == 0)
      return 0 ||
      rule.id;
    return 0 ||
    `${rule.id}[${childRules.map(childRule => stringify(childRule)).join(',')}]`;
  }
);

Rule.parse = parse;
Rule.stringify = stringify;
Rule.alias = alias;
Rule.Y = Y;
Rule.Char = Char;
Rule.NotChar = NotChar;
Rule.EOF = EOF;
Rule.Terminator = Terminator;
Rule.Optional = Optional;
Rule.Any = Any;
Rule.All = All;
Rule.Capture = Capture;
Rule.Before = Before;
Rule.After = After;
Rule.Alias = Alias;
Rule.Define = Define;
Rule.Rename = Rename;
Rule.Node = Node;
Rule.Plus = Plus;
Rule.Star = Star;
Rule.Ignore = Ignore;
Rule.GlobalIgnore = GlobalIgnore;
Rule.Constant = Constant;
Rule.Map = Map;
Rule.Repeat_n = Repeat_n;
Rule.Repeat_n0_n1 = Repeat_n0_n1;
Rule.Placeholder_0 = Placeholder_0;
Rule.Placeholder_1 = Placeholder_1;
Rule.Placeholder_n = Placeholder_n;

export {Rule}
export default Rule;