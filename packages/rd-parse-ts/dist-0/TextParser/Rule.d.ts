import { T } from '@packages/core';
interface RuleInternalKeys {
    readonly Rule: unique symbol;
}
declare const RuleInternalKeys: RuleInternalKeys;
declare let _: RuleInternalKeys;
declare type _ = typeof _;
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
declare let Rule: Rule.Class;
interface Rule<T0 = T.Any, T1 = T0> {
}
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
declare let Y: <TRule extends Rule>(gen: (f: TRule) => TRule) => TRule;
declare let Char: (alphabet: string) => <T0 = any>() => Rule<T0, T0>;
declare let NotChar: (alphabet: string) => <T0 = any>() => Rule<T0, T0>;
declare let EOF: <T0 = any>() => Rule<T0, T0>;
declare let Terminator: <T0 = any>() => Rule<T0, T0>;
declare let Optional: <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T0 | T1>;
declare function Any<TRules extends Rule[]>(...rules: TRules): (Rule<Rule.T0<TRules[number]>, Rule.T1<TRules[number]>>);
declare function All<T0, T1, T2, T3, T4, T5>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>, rule4: Rule<T4, T5>): Rule<T0, T5>;
declare function All<T0, T1, T2, T3, T4>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>): Rule<T0, T4>;
declare function All<T0, T1, T2, T3>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>): Rule<T0, T3>;
declare function All<T0, T1, T2>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>): Rule<T0, T2>;
declare let Capture: <T0, T1, T2>(rule: Rule<T0, T1>, hook: (text: string, state: T1) => T2) => Rule<T0, T2>;
declare let Before: <T0, T1, T2>(rule: Rule<T1, T2>, hook: (state: T0) => T1) => Rule<T0, T2>;
declare let After: <T0, T1, T2>(rule: Rule<T0, T1>, hook: (state: T0, newState: T1) => T2) => Rule<T0, T2>;
declare let Node: (id: T.String, childRules?: Rule[]) => <T0>() => Rule<T0, T0>;
declare namespace Rule {
    interface Alias {
        <T0, T1>(rule: Rule<T0, T1>): [aliasRule: Rule<T0, T1>][0];
    }
}
declare let alias: (id: T.String, childRules?: Rule[]) => Rule.Alias;
declare let Alias: (ruleAlias: Rule.Alias) => <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
declare let Define: (ruleAlias: Rule.Alias) => <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
declare let Rename: (ruleAlias: Rule.Alias) => <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
declare let Plus: <T0>(rule: Rule<T0, T0>) => Rule<T0, T0>;
declare let Star: <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T0 | T1>;
declare let Ignore: <T0>(ignoreRule: Rule<T0, T0>) => <T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
declare let GlobalIgnore: (ignoreRule: Rule) => <T0, T1>(rule: Rule<T0, T1>) => Rule<T0, T1>;
declare let Constant: (str: string) => <T0 = any>() => Rule<T0, T0>;
declare let Map: <T0, T1, T2>(rule: Rule<T0, T1>, f: (text: T.String, state: T1, $: Rule.Context) => [text: string, state: T2, $: Rule.Context] | null) => Rule<T0, T2>;
declare let Repeat_n: (n: T.Int) => <T0>(rule: Rule<T0, T0>) => Rule<T0, T0>;
declare let Repeat_n0_n1: (n0: T.Int, n1: T.Int) => <T0>(rule: Rule<T0, T0>) => Rule<T0, T0>;
declare let Placeholder_0: <T0 = any>() => Rule<T0, T0>;
declare let Placeholder_1: <T0 = any>() => Rule<T0, T0>;
declare let Placeholder_n: (n: T.Int) => <T0 = any>() => Rule<T0, T0>;
declare let parse: <T0, T1>(Grammar: Rule<T0, T1>, text: string, state: T0) => T1;
declare let stringify: (rule: Rule) => T.String;
export { Rule };
export default Rule;
