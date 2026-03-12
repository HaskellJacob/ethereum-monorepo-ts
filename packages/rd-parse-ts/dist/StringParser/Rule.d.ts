import { T } from '@packages/core';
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
declare function Any<TRules extends Rule[]>(...rules: TRules): (Rule<Rule.T0<TRules[number]>, Rule.T1<TRules[number]>>);
declare function All<T0, T1, T2, T3, T4, T5>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>, rule4: Rule<T4, T5>): Rule<T0, T5>;
declare function All<T0, T1, T2, T3, T4>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>): Rule<T0, T4>;
declare function All<T0, T1, T2, T3>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>): Rule<T0, T3>;
declare function All<T0, T1, T2>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>): Rule<T0, T2>;
declare let Rule: {
    new: <T0 = any, T1 = any>(id: string, f: (text: string, state: T0, $: Rule.Context) => [text: string, state: T1, $: Rule.Context] | null) => Rule<T0, T1>;
    parse: <T0_1, T1_1>(Grammar: Rule<T0_1, T1_1>, text: string, state: T0_1) => T1_1;
    Char: <T0_2 = any>(alphabet: string) => Rule<T0_2, T0_2>;
    NotChar: <T0_3 = any>(alphabet: string) => Rule<T0_3, T0_3>;
    EOF: <T0_4 = any>() => Rule<T0_4, T0_4>;
    Terminator: <T0_5 = any>() => Rule<T0_5, T0_5>;
    Optional: <T0_6, T1_2>(rule: Rule<T0_6, T1_2>) => Rule<T0_6, T0_6 | T1_2>;
    Any: typeof Any;
    All: typeof All;
    Capture: <T0_7, T1_3, T2>(rule: Rule<T0_7, T1_3>, hook: (text: string, state: T1_3) => T2) => Rule<T0_7, T2>;
    Before: <T0_8, T1_4, T2_1>(rule: Rule<T1_4, T2_1>, hook: (state: T0_8) => T1_4) => Rule<T0_8, T2_1>;
    After: <T0_9, T1_5, T2_2>(rule: Rule<T0_9, T1_5>, hook: (state: T0_9, newState: T1_5) => T2_2) => Rule<T0_9, T2_2>;
    Plus: <T0_10>(rule: Rule<T0_10, T0_10>) => Rule<T0_10, T0_10>;
    Star: <T0_11, T1_6>(rule: Rule<T0_11, T1_6>) => Rule<T0_11, T0_11 | T1_6>;
    Ignore: <T0_12>(ignoreRule: Rule<T0_12, T0_12>) => <T1_7>(rule: Rule<T0_12, T1_7>) => Rule<T0_12, T1_7>;
    GlobalIgnore: <T0_13>(ignoreRule: Rule<T0_13, T0_13>) => <T1_8>(rule: Rule<T0_13, T1_8>) => Rule<T0_13, T1_8>;
    Constant: <T0_14 = any>(str: string) => Rule<T0_14, T0_14>;
    Rename: (id: T.String) => <T0_15, T1_9>(rule: Rule<T0_15, T1_9>) => Rule<T0_15, T1_9>;
    Map: <T0_16, T1_10, T2_3>(rule: Rule<T0_16, T1_10>, f: (text: T.String, state: T1_10, $: Rule.Context) => [text: string, state: T2_3, $: Rule.Context] | null) => Rule<T0_16, T2_3>;
    Repeat: (n: T.Int) => <T0_17>(rule: Rule<T0_17, T0_17>) => Rule<T0_17, T0_17>;
    Repeat_n: (n: T.Int) => <T0_17>(rule: Rule<T0_17, T0_17>) => Rule<T0_17, T0_17>;
    Repeat_n0_n1: (n0: T.Int, n1: T.Int) => <T0_18>(rule: Rule<T0_18, T0_18>) => Rule<T0_18, T0_18>;
    Placeholder: <T0_19 = any>(n: T.Int) => Rule<T0_19, T0_19>;
    Placeholder_0: <T0_20 = any>() => Rule<T0_20, T0_20>;
    Placeholder_1: <T0_21 = any>() => Rule<T0_21, T0_21>;
    Placeholder_n: <T0_19 = any>(n: T.Int) => Rule<T0_19, T0_19>;
};
export { Rule };
export default Rule;
