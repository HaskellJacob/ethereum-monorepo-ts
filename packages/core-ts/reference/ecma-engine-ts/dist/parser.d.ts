import { T } from 'lib';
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
declare function Any<TRules extends Rule[]>(...rules: TRules): ([
    T.Any.ForbidUnion<Rule.T0<TRules[number]>>
] extends [never] ? never : Rule<Rule.T0<TRules[number]>, Rule.T1<TRules[number]>>);
declare function All<T0, T1, T2, T3, T4, T5>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>, rule4: Rule<T4, T5>): Rule<T0, T5>;
declare function All<T0, T1, T2, T3, T4>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>): Rule<T0, T4>;
declare function All<T0, T1, T2, T3>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>, rule2: Rule<T2, T3>): Rule<T0, T3>;
declare function All<T0, T1, T2>(rule0: Rule<T0, T1>, rule1: Rule<T1, T2>): Rule<T0, T2>;
declare let parse: <T0, T1>(Grammar: Rule<T0, T1>, text: string, state: T0) => T1;
declare let Rule: {
    Char: <T0 = any>(alphabet: string) => Rule<T0, T0>;
    NotChar: <T0_1 = any>(alphabet: string) => Rule<T0_1, T0_1>;
    EOF: <T0_2 = any>() => Rule<T0_2, T0_2>;
    Terminator: <T0_3 = any>() => Rule<T0_3, T0_3>;
    Optional: <T0_4, T1>(rule: Rule<T0_4, T1>) => Rule<T0_4, T0_4 | T1>;
    Any: typeof Any;
    All: typeof All;
    Capture: <T0_5, T1_1, T2>(rule: Rule<T0_5, T1_1>, hook: (text: string, state: T1_1) => T2) => Rule<T0_5, T2>;
    Before: <T0_6, T1_2, T2_1>(rule: Rule<T1_2, T2_1>, hook: (state: T0_6) => T1_2) => Rule<T0_6, T2_1>;
    After: <T0_7, T1_3, T2_2>(rule: Rule<T0_7, T1_3>, hook: (state: T0_7, newState: T1_3) => T2_2) => Rule<T0_7, T2_2>;
    Plus: <T0_8>(rule: Rule<T0_8, T0_8>) => Rule<T0_8, T0_8>;
    Star: <T0_9, T1_4>(rule: Rule<T0_9, T1_4>) => Rule<T0_9, T0_9 | T1_4>;
    Ignore: <T0_10>(ignoreRule: Rule<T0_10, T0_10>) => <T1_5>(rule: Rule<T0_10, T1_5>) => Rule<T0_10, T1_5>;
    GlobalIgnore: <T0_11>(ignoreRule: Rule<T0_11, T0_11>) => <T1_6>(rule: Rule<T0_11, T1_6>) => Rule<T0_11, T1_6>;
    Constant: <T0_12 = any>(str: string) => Rule<T0_12, T0_12>;
};
export { Rule, parse, };
