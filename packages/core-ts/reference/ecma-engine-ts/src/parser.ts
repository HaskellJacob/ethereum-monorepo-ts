import {
  T,
  TP,
  $create,
  $placeholder,
  $applyL,
  $Fluent_1,
} from 'lib'
import {Y} from './Y'

let errorStack: [text: string, state: any, $: Rule.Context] | null = null;

interface Rule<T0 = any, T1 = T0> {
  (text: string, state: T0, $: Rule.Context): [text: string, state: T1, $: Rule.Context] | null;
  id: string;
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
  TP.Object.assign(
    $applyL(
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
      )) as Rule<T0, T1>
    )
    (rule => ((text, state, $) => {
      let r = rule(text, state, $);
      if (r) {
        return r;
      }
      if (!errorStack || text.length < errorStack[0].length) {
        errorStack = [text, state, $];
      }
      return r;
    }) as typeof rule),
    $create<{[K in keyof Rule<T0, T1>]: Rule<T0, T1>[K]}>({
      id,
    })
  )
);

let Char: <T0 = any>(alphabet: string) => Rule<T0>;
Char = (
  alphabet =>
  newRule('Char', (text, state, $) => (
    (text.length > 0 && alphabet.indexOf(text.charAt(0)) > -1) ? [text.substr(1), state, $] : null
  ))
);

let NotChar: <T0 = any>(alphabet: string) => Rule<T0>;
NotChar = (
  alphabet =>
  newRule('NotChar', (text, state, $) => (
    (text.length > 0 && alphabet.indexOf(text.charAt(0)) == -1) ? [text.substr(1), state, $] : null
  ))
);

let EOF: <T0 = any>() => Rule<T0>;
EOF = (
  () =>
  newRule('EOF', (text, state, $) => (
    text === "" ? [text, state, $] : null
  ))
);

let Terminator: <T0 = any>() => Rule<T0>;
Terminator = (
  () =>
  newRule('Terminator', (text, state, $) => (
    ['', state, $]
  ))
);

let Optional: <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T0 | T1>;
Optional = (
  <T0, T1>(rule: Rule<T0, T1>) =>
  newRule<T0, T0 | T1>('Optional', (text, state, $) => (
    rule(text, state, $) || [text, state, $]
  ))
);

function Any<TRules extends Rule[]>(...rules: TRules): (
  [T.Any.ForbidUnion<Rule.T0<TRules[number]>>] extends [never] ?
  never :
  Rule<Rule.T0<TRules[number]>, Rule.T1<TRules[number]>>
);
function Any(...rules: Rule[]): Rule {
  return newRule('Any', (text, state, $) => {
    let r: [text: string, state: any, $: Rule.Context] | null = null;
    for (let i = 0, n = rules.length; i ^ n; i++) {
      let rule = rules[i];
      r = rule(text, state, $);
      if (r) return r;
    }
    return r;
  });
}

function All<T0, T1, T2, T3, T4, T5>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>, rule4: Rule<T4, T5>): Rule<T0, T5>;
function All<T0, T1, T2, T3, T4>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>): Rule<T0, T4>;
function All<T0, T1, T2, T3>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>): Rule<T0, T3>;
function All<T0, T1, T2>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>): Rule<T0, T2>;
function All(...rules: Rule[]): Rule {
  return newRule('All', (text, state, $) => {
    let r: [text: string, state: any, $: Rule.Context] | null = null;
    for (let i = 0, n = rules.length; i ^ n; i++) {
      let rule = rules[i];
      r = rule(text, state, $);
      if (!r) return r;
      text = r[0];
      state = r[1];
    }
    return [text, state, $];
  });
}

let Capture: <T0, T1, T2>(rule: Rule<T0, T1>, hook: (text: string, state: T1) => [state: T2][0]) => Rule<T0, T2>;
Capture = (
  (rule, hook) =>
  newRule('Capture', (text, state, $) => {
    let r = rule(text, state, $);
    if (r) {
      let [t, s] = r;
      return [t, hook(text.substr(0, text.length - t.length), s), $];
    }
    return r;
  })
);

let Before: <T0, T1, T2>(rule: Rule<T1, T2>, hook: (state: T0) => [state: T1][0]) => Rule<T0, T2>;
Before = (
  (rule, hook) =>
  newRule('Before', (text, state, $) => (
    rule(text, hook(state), $)
  ))
);

let After: <T0, T1, T2>(rule: Rule<T0, T1>, hook: (state: T0, newState: T1) => [state: T2][0]) => Rule<T0, T2>;
After = (
  (rule, hook) =>
  newRule('After', (text, state, $) => {
    let r = rule(text, state, $);
    if (r) {
      return [r[0], hook(state, r[1]), $];
    }
    return r;
  })
);

let Plus: <T0>(rule: Rule<T0, T0>) => Rule<T0, T0>;
Plus = (
  rule =>
  Y(Plus => (
    Any(All(rule, Plus), rule)
  ))
);

let Star: <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T0 | T1>;
Star = rule => Plus(Optional(rule));

let Ignore: <T0>(ignoreRule: Rule<T0>) => <T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
Ignore = (
  ignoreRule =>
  rule =>
  Y(Ignore => (
    Any(All(ignoreRule, Ignore), rule)
  ))
);

let GlobalIgnore: <T0>(ignoreRule: Rule<T0>) => <T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
GlobalIgnore = (
  ignoreRule =>
  rule =>
  newRule(rule.id, (text, state, $) => (
    rule(text, state, {...$, ignoreRules: $.ignoreRules.concat([ignoreRule])})
  ))
);

let Constant: <T0 = any>(str: string) => Rule<T0>;
Constant = (
  str =>
  newRule('Constant', (text, state, $) => (
    (text.substr(0, str.length) === str) ? [text.substr(str.length), state, $] : null
  ))
);

let parse: <T0, T1>(Grammar: Rule<T0, T1>, text: string, state: T0) => T1;
parse = (
  (grammar, text, state) => {
    let r = grammar(text, state, {ignoreRules: []});
    if (r) {
      return r[1];
    }
    console.error(errorStack);
    errorStack = null;
    throw new Error('The text cannot be parsed.');
  }
);

let Rule = {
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
};

export {
  Rule,
  parse,
}