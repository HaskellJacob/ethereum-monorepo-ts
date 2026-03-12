import {
  T,
  $,
} from '@packages/core'
import {Y, Y_} from '@packages/rd-parse/Y'
import '../../polyfill/Uint8Array'
import * as hex from '../../util/hex'

let errorStack: [ruleIds: T.String[], bytes: Uint8Array, state: T.Any, $: Rule.Context] | null = null;

interface Rule<T0 = T.Any, T1 = T0> {
  (bytes: Uint8Array, state: T0, $: Rule.Context): [bytes: Uint8Array, state: T1, $: Rule.Context] | null;
  id: T.String;
  parent: Rule<T.Any> | null;
}
declare namespace Rule {
  type T0<TRule> = TRule extends Rule<infer T0, any> ? T0 : never;
  type T1<TRule> = TRule extends Rule<any, infer T1> ? T1 : never;
  interface Context {
    ignoreRules: Rule[];
  }
}

/*let newRule: <T0 = T.Any, T1 = T.Any>(id: T.String, f: (bytes: Uint8Array, state: T0, $: Rule.Context) => [bytes: Uint8Array, state: T1, $: Rule.Context] | null) => Rule<T0, T1>;
newRule = (
  <T0, T1>(id: string, f: (bytes: Uint8Array, state: T0, $: Rule.Context) => [bytes: Uint8Array, state: T1, $: Rule.Context] | null) => 
  TP.Object.assign(
    $.applyL(
      ((bytes, state, $) => (
        $.ignoreRules.length == 0 ?
        f(bytes, state, $) :
        (function () {
          let didIgnore = true;
          while (didIgnore) {
            didIgnore = false;
            for (let i = 0, n = $.ignoreRules.length; i ^ n; i++) {
              let ignoreRule = $.ignoreRules[i];
              let r = ignoreRule(bytes, state, {ignoreRules: []});
              if (r) {
                bytes = r[0];
                state = r[1];
                didIgnore = true;
                break;
              }
            }
          }
          return f(bytes, state, $);
        })()
      )) as Rule<T0, T1>
    )
    (rule => ((bytes, state, $) => {
      let r = rule(bytes, state, $);
      if (r) {
        return r;
      }
      if (!errorStack || bytes.length < errorStack[1].length) {
        errorStack = [id, bytes, state, $];
      }
      return r;
    }) as typeof rule),
    $.create<{[K in keyof Rule<T0, T1>]: Rule<T0, T1>[K]}>({
      id,
      parent: null,
    })
  )
);*/
let newRule: <T0 = T.Any, T1 = T.Any>(id: T.String, f: (bytes: Uint8Array, state: T0, $: Rule.Context) => [bytes: Uint8Array, state: T1, $: Rule.Context] | null) => Rule<T0, T1>;
newRule = (
  <T0, T1>(id: string, f: (bytes: Uint8Array, state: T0, $: Rule.Context) => [bytes: Uint8Array, state: T1, $: Rule.Context] | null) => 
  $.T.Object.assign(
    ((bytes, state, $) => (
      $.ignoreRules.length == 0 ?
      f(bytes, state, $) :
      (function () {
        let didIgnore = true;
        while (didIgnore) {
          didIgnore = false;
          for (let i = 0, n = $.ignoreRules.length; i ^ n; i++) {
            let ignoreRule = $.ignoreRules[i];
            let r = ignoreRule(bytes, state, {ignoreRules: []});
            if (r) {
              bytes = r[0];
              state = r[1];
              didIgnore = true;
              break;
            }
          }
        }
        return f(bytes, state, $);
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
        let ruleIds: T.String[] = [];
        let parentRule: typeof rule = rule;
        while (parentRule.parent) {
          ruleIds.push(parentRule.id);
          if (parentRule.parent)
            parentRule = parentRule.parent;
          else
            break;
        }
        ruleIds.push(parentRule.id);
        errorStack = [ruleIds, bytes, state, $];
      }
      return r;
    });
    return rule;
  });

let Optional: <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T0 | T1>;
Optional = (
  <T0, T1>(rule: Rule<T0, T1>) =>
  $.applyL(newRule<T0, T0 | T1>(`Optional(${rule.id})`, (bytes, state, $) => (
    rule(bytes, state, $) || [bytes, state, $]
  )))
  (newRule => (rule.parent = newRule, newRule))
);

function Any<TRules extends Rule[]>(...rules: TRules): (
  Rule<Rule.T0<TRules[number]>, Rule.T1<TRules[number]>>
);
function Any(...rules: Rule[]): Rule {
  return 0 || 
  $.applyL(newRule(`Any(${rules.map(rule => rule.id).join(',')})`, (bytes, state, $) => {
    let r: [bytes: Uint8Array, state: T.Any, $: Rule.Context] | null = null;
    for (let i = 0, n = rules.length; i ^ n; i++) {
      let rule = rules[i];
      r = rule(bytes, state, $);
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
  $.applyL(newRule(`All(${rules.map(rule => rule.id).join(',')})`, (bytes, state, $) => {
    let r: [bytes: Uint8Array, state: T.Any, $: Rule.Context] | null = null;
    for (let i = 0, n = rules.length; i ^ n; i++) {
      let rule = rules[i];
      r = rule(bytes, state, $);
      if (!r) return r;
      bytes = r[0];
      state = r[1];
    }
    return [bytes, state, $];
  }))
  (newRule => (rules.forEach(rule => rule.parent = newRule), newRule));
}

let Capture: <T0, T1, T2>(rule: Rule<T0, T1>, hook: (bytes: Uint8Array, state: T1) => [state: T2][0]) => Rule<T0, T2>;
Capture = (
  (rule, hook) =>
  $.applyL(newRule(`Capture(${rule.id})`, (bytes, state, $) => {
    let r = rule(bytes, state, $);
    if (r) {
      let [t, s] = r;
      return [t, hook(bytes.subarray(0, bytes.length - t.length), s), $];
    }
    return r;
  }))
  (newRule => (rule.parent = newRule, newRule))
);

let Before: <T0, T1, T2>(rule: Rule<T1, T2>, hook: (state: T0) => [state: T1][0]) => Rule<T0, T2>;
Before = (
  (rule, hook) =>
  $.applyL(newRule(`Before(${rule.id})`, (bytes, state, $) => (
    rule(bytes, hook(state), $)
  )))
  (newRule => (rule.parent = newRule, newRule))
);

let After: <T0, T1, T2>(rule: Rule<T0, T1>, hook: (state: T0, newState: T1) => [state: T2][0]) => Rule<T0, T2>;
After = (
  (rule, hook) =>
  $.applyL(newRule(`After(${rule.id})`, (bytes, state, $) => {
    let r = rule(bytes, state, $);
    if (r) {
      return [r[0], hook(state, r[1]), $];
    }
    return r;
  }))
  (newRule => (rule.parent = newRule, newRule))
);

let Plus: <T0>(rule: Rule<T0>) => Rule<T0>;
Plus = (
  rule =>
  Y(Plus => (
    Any(All(rule, Plus), rule)
  ))
);

let Star: <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T0 | T1>;
Star = <T0, T1>(rule: Rule<T0, T1>) => Optional(Plus(rule as Rule<T0 | T1>));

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
  newRule(rule.id, (bytes, state, $) => (
    rule(bytes, state, {...$, ignoreRules: $.ignoreRules.concat([ignoreRule])})
  ))
);

let Rename: (id: T.String) => <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
Rename = id => rule => (
  $.applyL
  (Rule.new(id, (bytes, state, $) => (
    rule(bytes, state, $)
  )))
  (newRule => (rule.parent = newRule, newRule))
);

let parse: <T0, T1>(Grammar: Rule<T0, T1>, bytes: Uint8Array, state: T0) => T1;
parse = (
  (grammar, bytes, state) => {
    let r = grammar(bytes, state, {ignoreRules: []});
    if (r) {
      return r[1];
    }
    console.error(errorStack);
    errorStack = null;
    throw new Error('The text cannot be parsed.');
  }
);

let Constant: <T0 = T.Any>(hex: T.String) => Rule<T0>;
Constant = (
  hex0 =>
  newRule('Constant', (bytes, state, $) => {
    let bytes0 = hex.decode(hex0);
    return 0 ||
    bytes.subarray(0, bytes0.length).eq(bytes0) ? [bytes.subarray(bytes0.length), state, $] : null;
  })
);

let Zero = <T0 = T.Any>() => Rename('Zero')(Constant<T0>('0x00'));
let One = <T0 = T.Any>() => Rename('One')(Constant<T0>('0x01'));

let Map: 
  <T0, T1, T2>(
    rule: Rule<T0, T1>,
    f: (bytes: Uint8Array, state: T1, $: Rule.Context) => [bytes: Uint8Array, state: T2, $: Rule.Context] | null
  ) => 
  Rule<T0, T2>;
Map = (rule, f) => (
  newRule(`Map(${rule.id})`, (bytes, state, $) => {
    let r0 = rule(bytes, state, $);
    if (r0) {
      let r1 = f(...r0);
      return r1;
    }
    return null;
  })
);

let Repeat_n: (n: T.Int) => <T0>(rule: Rule<T0>) => Rule<T0>;
Repeat_n = n => rule => (
  Rename(`Repeat_n(${n})(${rule.id})`)(
    Y_((Repeat, i) => (
      i + 1 < n ?
      All(rule, Repeat) :
      rule
    ))
  )
);
let Repeat = Repeat_n;

let Repeat_n0_n1: (n0: T.Int, n1: T.Int) => <T0>(rule: Rule<T0>) => Rule<T0>;
Repeat_n0_n1 = (n0, n1) => rule => (
  Y_((Repeat, i) => (
    (i + 1 < n0) ?
    All(rule, Repeat) :
    (i + 1 < n1) ?
    Any(All(rule, Repeat), rule) :
    rule
  ))
);

let Placeholder_0 = <T0 = T.Any>() => newRule<T0, T0>('Placeholder(0)', (bytes, state, $) => (
  [bytes, state, $]
));

let Placeholder_1 = <T0 = T.Any>() => newRule<T0, T0>('Placeholder(1)', (bytes, state, $) => (
  bytes.length > 0 ?
  [bytes.subarray(1), state, $] :
  null
));

let Placeholder: <T0 = T.Any>(byteSize: T.Int) => Rule<T0>;
Placeholder = (
  <T0>(byteSize) => {
    let Placeholder_1 = newRule<T0, T0>(`Placeholder(${byteSize})`, (bytes, state, $) => (
      bytes.length > 0 ?
      [bytes.subarray(1), state, $] :
      null
    ));
    return 0 ||
    Y_<Rule<T0>>((Placeholder, i) => (
      (i + 1 < byteSize) ?
      All(Placeholder_1, Placeholder) :
      Placeholder_1
    ))
  }
);

let LPad: (byteSize: T.Int) => <T0>(rule: Rule<T0>) => Rule<T0>;
LPad = (
  byteSize =>
  rule =>
  newRule(`LPad(${byteSize})(${rule.id})`, (bytes, state, $) => {
    if (bytes.length < byteSize) {
      return null;
    }
    let n = 0;
    for (; n != byteSize && bytes[n] == 0; n++) {}
    if (n != byteSize) {
      bytes = bytes.subarray(n);
      let n0 = bytes.length;
      let r = rule(bytes, state, $);
      if (r) {
        bytes = r[0];
        state = r[1];
        let n1 = bytes.length;
        if (n + n0 - n1 == byteSize)
          return r;
      }
      return null;
    }
    return [bytes.subarray(n), state, $];
  })
);

let RPad: (byteSize: T.Int) => <T0>(rule: Rule<T0>) => Rule<T0>;
RPad = (
  byteSize =>
  rule =>
  newRule(`RPad(${byteSize})(${rule.id})`, (bytes, state, $) => {
    if (bytes.length < byteSize) {
      return null;
    }
    let n0 = bytes.length;
    let r = rule(bytes, state, $);
    if (r) {
      bytes = r[0];
      state = r[1];
      let n1 = bytes.length;
      let k = n0 - n1;
      let n = 0;
      for (; n != bytes.length; n++) {
        if (bytes[n] != 0) break;
      }
      if (n + k != byteSize)
        return null;
      return [bytes.subarray(n), state, $];
    }
    return null;
  })
);

let Rule = {
  new: newRule,
  parse,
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
  Zero,
  One,
  Map,
  Repeat,
  Repeat_n,
  Repeat_n0_n1,
  Placeholder_0,
  Placeholder_1,
  Placeholder,
  LPad,
  RPad,
};

export {Rule}
export default Rule