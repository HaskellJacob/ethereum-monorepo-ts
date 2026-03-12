import {
  T,
  $
} from '@packages/core'
import {Y, X, Y_, X_} from 'lib/Y'

let errorStack: [rules: Rule[], text: string, state: any, $: Rule.Context] | null = null;

interface Rule<T0 = T.Any, T1 = T0> {
  (text: string, state: T0, $: Rule.Context): [text: string, state: T1, $: Rule.Context] | null;
  id: string;
  parent: Rule | null;
}
declare namespace Rule {
  type T0<TRule> = TRule extends Rule<infer T0, any> ? T0 : never;
  type T1<TRule> = TRule extends Rule<any, infer T1> ? T1 : never;
  interface Context {
    ignoreRules: Rule[];
  }
}
let newRule: <T0 = any, T1 = any>(id: string, f: (text: string, state: T0, $: Rule.Context) => [text: string, state: T1, $: Rule.Context] | null) => Rule<T0, T1>;
newRule = (
  <T0, T1>(id: string, f: (text: string, state: T0, $: Rule.Context) => [text: string, state: T1, $: Rule.Context] | null) => 
  $.T.Object.assign(
    ((text, state, $) => (
      $.ignoreRules.length == 0 ?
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
    )) as Rule<T0, T1>,
    $.create<{[K in keyof Rule<T0, T1>]: Rule<T0, T1>[K]}>({
      id,
      parent: null,
    })
  )
);
newRule =
  $.applyL(newRule)
  (newRule => (id, f) => {
    let rule = newRule(id, (bytes, state, $) => {
      let r = f(bytes, state, $);
      if (r) {
        return r;
      }
      if (!errorStack || bytes.length < errorStack[1].length) {
        let rules: Rule[] = [];
        let parentRule: typeof rule = rule;
        while (parentRule.parent) {
          rules.push(parentRule);
          if (parentRule.parent)
            parentRule = parentRule.parent;
          else
            break;
        }
        rules.push(parentRule);
        errorStack = [rules, bytes, state, $];
      }
      return r;
    });
    return rule;
  });

let Recurse: <TFn extends Rule>(gen: (f: TFn) => TFn) => TFn;
Recurse = <TRule extends Rule>(gen: (f: TRule) => TRule) => {
  let xx: TRule;
  let gen_xx: TRule;
  return 0 ||
  (x => x(x))(
    $.create<X<TRule>>(x => (
      xx = ((...as) => x(x)(...as)) as TRule,
      gen_xx = gen(xx),
      xx.parent = gen_xx,
      gen_xx
    ))
  );
};

let Char: <T0 = any>(alphabet: string) => Rule<T0>;
Char = (
  alphabet =>
  Rule.new(`Char("${alphabet}")`, (text, state, $) => (
    (text.length > 0 && alphabet.indexOf(text.charAt(0)) > -1) ? [text.substr(1), state, $] : null
  ))
);

let NotChar: <T0 = any>(alphabet: string) => Rule<T0>;
NotChar = (
  alphabet =>
  Rule.new(`NotChar("${alphabet}")`, (text, state, $) => (
    (text.length > 0 && alphabet.indexOf(text.charAt(0)) == -1) ? [text.substr(1), state, $] : null
  ))
);

let EOF: <T0 = any>() => Rule<T0>;
EOF = (
  () =>
  Rule.new('EOF', (text, state, $) => (
    text === "" ? [text, state, $] : null
  ))
);

let Terminator: <T0 = any>() => Rule<T0>;
Terminator = (
  () =>
  Rule.new('Terminator', (text, state, $) => (
    ['', state, $]
  ))
);

let Optional: <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T0 | T1>;
Optional = (
  <T0, T1>(rule: Rule<T0, T1>) =>
  $.applyL
  (Rule.new<T0, T0 | T1>(`Optional(${rule.id})`, (text, state, $) => (
    rule(text, state, $) || [text, state, $]
  )))
  (newRule => (rule.parent = newRule, newRule))
);

function Any<TRules extends Rule[]>(...rules: TRules): (
  /*[T.Any.ForbidUnion<Rule.T0<TRules[number]>>] extends [never] ?
  never :*/
  Rule<Rule.T0<TRules[number]>, Rule.T1<TRules[number]>>
);
function Any(...rules: Rule[]): Rule {
  return 0 ||
  $.applyL
  (Rule.new(`Any(${rules.map(rule => rule.id).join(',')})`, (text, state, $) => {
    let r: [text: string, state: any, $: Rule.Context] | null = null;
    for (let i = 0, n = rules.length; i ^ n; i++) {
      let rule = rules[i];
      r = rule(text, state, $);
      if (r) return r;
    }
    return r;
  }))
  (newRule => (rules.forEach(rule => rule.parent = newRule), newRule));
}

function All<T0, T1, T2, T3, T4, T5>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>, rule4: Rule<T4, T5>): Rule<T0, T5>;
function All<T0, T1, T2, T3, T4>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>): Rule<T0, T4>;
function All<T0, T1, T2, T3>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>): Rule<T0, T3>;
function All<T0, T1, T2>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>): Rule<T0, T2>;
function All(...rules: Rule[]): Rule {
  return 0 ||
  $.applyL
  (Rule.new(`All(${rules.map(rule => rule.id).join(',')})`, (text, state, $) => {
    let r: [text: string, state: any, $: Rule.Context] | null = null;
    for (let i = 0, n = rules.length; i ^ n; i++) {
      let rule = rules[i];
      r = rule(text, state, $);
      if (!r) return r;
      text = r[0];
      state = r[1];
    }
    return [text, state, $];
  }))
  (newRule => (rules.forEach(rule => rule.parent = newRule), newRule));
}

let Capture: <T0, T1, T2>(rule: Rule<T0, T1>, hook: (text: string, state: T1) => [state: T2][0]) => Rule<T0, T2>;
Capture = (
  (rule, hook) =>
  $.applyL
  (Rule.new(`Capture(${rule.id})`, (text, state, $) => {
    let r = rule(text, state, $);
    if (r) {
      let [t, s] = r;
      return [t, hook(text.substr(0, text.length - t.length), s), $];
    }
    return r;
  }))
  (newRule => (rule.parent = newRule, newRule))
);

let Before: <T0, T1, T2>(rule: Rule<T1, T2>, hook: (state: T0) => [state: T1][0]) => Rule<T0, T2>;
Before = (
  (rule, hook) =>
  $.applyL
  (Rule.new(`Before(${rule.id})`, (text, state, $) => (
    rule(text, hook(state), $)
  )))
  (newRule => (rule.parent = newRule, newRule))
);

let After: <T0, T1, T2>(rule: Rule<T0, T1>, hook: (state: T0, newState: T1) => [state: T2][0]) => Rule<T0, T2>;
After = (
  (rule, hook) =>
  $.applyL
  (Rule.new(`After(${rule.id})`, (text, state, $) => {
    let r = rule(text, state, $);
    if (r) {
      return [r[0], hook(state, r[1]), $];
    }
    return r;
  }))
  (newRule => (rule.parent = newRule, newRule))
);

let Plus: <T0>(rule: Rule<T0>) => Rule<T0>;
Plus = (
  <T0>(rule: Rule<T0>) =>
  $.applyL
  (Y<Rule<T0>>(Plus => (
    Any(All(rule, Plus), rule)
  )))
  /*(Recurse<Rule<T0>>(Plus => (
    Any(All(rule, Plus), rule)
  )))*/
  ($.applyR(_ => Rename(`Plus(${rule.id})`)(_)))
  (newRule => (rule.parent = newRule, newRule))
);

let Star: <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T0 | T1>;
Star = (
  <T0, T1>(rule: Rule<T0, T1>) => 
  $.applyL
  (Optional(Plus(rule as Rule<T0 | T1>)))
  ($.applyR(_ => Rename(`Star(${rule.id})`)(_)))
  (newRule => (rule.parent = newRule, newRule))
);

let Ignore: <T0>(ignoreRule: Rule<T0>) => <T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
Ignore = (
  <T0>(ignoreRule: Rule<T0>) =>
  <T1>(rule: Rule<T0, T1>) =>
  $.applyL
  (Y<Rule<T0, T1>>(Ignore => (
    Any(All(ignoreRule, Ignore), rule)
  )))
  ($.applyR(_ => Rename(`Ignore(${ignoreRule.id})(${rule.id})`)(_)))
  (newRule => (rule.parent = newRule, ignoreRule.parent = newRule, newRule))
);

let GlobalIgnore: <T0>(ignoreRule: Rule<T0>) => <T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
GlobalIgnore = (
  ignoreRule =>
  rule =>
  $.applyL
  (Rule.new(rule.id, (text, state, $) => (
    rule(text, state, {...$, ignoreRules: $.ignoreRules.concat([ignoreRule])})
  )))
  ($.applyR(_ => Rename(`GlobalIgnore(${ignoreRule.id})(${rule.id})`)(_)))
  (newRule => (rule.parent = newRule, ignoreRule.parent = newRule, newRule))
);

let Constant: <T0 = any>(str: string) => Rule<T0>;
Constant = (
  str =>
  Rule.new(`Constant("${str}")`, (text, state, $) => (
    (text.substr(0, str.length) === str) ? [text.substr(str.length), state, $] : null
  ))
);

let Rename: (id: T.String) => <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
Rename = (
  id => 
  rule =>
  $.applyL
  (Rule.new(id, (bytes, state, $) => (
    rule(bytes, state, $)
  )))
  (newRule => (rule.parent = newRule, newRule))
);

let Map: 
  <T0, T1, T2>(
    rule: Rule<T0, T1>,
    f: (text: T.String, state: T1, $: Rule.Context) => [text: T.String, state: T2, $: Rule.Context] | null
  ) => 
  Rule<T0, T2>;
Map = (
  (rule, f) => 
  $.applyL
  (newRule(`Map(${rule.id})`, (text, state, $) => {
    let r0 = rule(text, state, $);
    if (r0) {
      let r1 = f(...r0);
      return r1;
    }
    return null;
  }))
  (newRule => (rule.parent = newRule, newRule))
);

let Repeat_n: (n: T.Int) => <T0>(rule: Rule<T0>) => Rule<T0>;
Repeat_n = (
  (n: T.Int) => 
  <T0>(rule: Rule<T0>) => 
  $.applyL
  (Y_<Rule<T0>>((Repeat, i) => (
    i + 1 < n ?
    All(rule, Repeat) :
    rule
  )))
  ($.applyR(_ => Rename(`Repeat_n(${n})(${rule.id})`)(_)))
  (newRule => (rule.parent = newRule, newRule))
);
let Repeat = Repeat_n;

let Repeat_n0_n1: (n0: T.Int, n1: T.Int) => <T0>(rule: Rule<T0>) => Rule<T0>;
Repeat_n0_n1 = ( 
  (n0: T.Int, n1: T.Int) => 
  <T0>(rule: Rule<T0>) =>
  $.applyL 
  (Y_<Rule<T0>>((Repeat, i) => (
    (i + 1 < n0) ?
    All(rule, Repeat) :
    (i + 1 < n1) ?
    Any(All(rule, Repeat), rule) :
    rule
  )))
  ($.applyR(_ => Rename(`Repeat_n0_n1(${n0},${n1})(${rule.id})`)(_)))
  (newRule => (rule.parent = newRule, newRule))
);

let Placeholder_0: <T0 = T.Any>() => Rule<T0>;
Placeholder_0 = (
  () =>
  Rule.new('Placeholder(0)', (...args) => args)
);

let Placeholder_1: <T0 = T.Any>() => Rule<T0>;
Placeholder_1 = (
  () =>
  Rule.new('Placeholder(1)', (text, state, $) => [text.substring(1), state, $])
);

let Placeholder_n: <T0 = T.Any>(n: T.Int) => Rule<T0>;
Placeholder_n = (
  n =>
  $.applyL
  (Repeat_n(n)(Placeholder_1()))
  (_ => Rename(`Placeholder(${n})`)(_))
);
let Placeholder = Placeholder_n;

let parse: <T0, T1>(Grammar: Rule<T0, T1>, text: string, state: T0) => T1;
parse = (
  (grammar, text, state) => {
    let r = grammar(text, state, {ignoreRules: []});
    if (r) {
      return r[1];
    }
    let showErrorStack = () => {
      if (errorStack) {
        let [rules, ...args] = errorStack;
        console.error(JSON.stringify([rules.map(rule => rule.id), ...args], null, 2));
      }
    }
    showErrorStack();
    errorStack = null;
    throw new Error('The text cannot be parsed.');
  }
);

let Rule = {
  new: newRule,
  parse,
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
  Placeholder_1,
  Placeholder_n,
};

export {Rule}
export default Rule