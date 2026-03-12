import Rule from 'lib/StringParser/Rule';
declare let StringParser: {
    Rule: {
        new: <T0 = any, T1 = any>(id: string, f: (text: string, state: T0, $: Rule.Context) => [text: string, state: T1, $: Rule.Context] | null) => Rule<T0, T1>;
        parse: <T0_1, T1_1>(Grammar: Rule<T0_1, T1_1>, text: string, state: T0_1) => T1_1;
        Char: <T0_2 = any>(alphabet: string) => Rule<T0_2, T0_2>;
        NotChar: <T0_3 = any>(alphabet: string) => Rule<T0_3, T0_3>;
        EOF: <T0_4 = any>() => Rule<T0_4, T0_4>;
        Terminator: <T0_5 = any>() => Rule<T0_5, T0_5>;
        Optional: <T0_6, T1_2>(rule: Rule<T0_6, T1_2>) => Rule<T0_6, T0_6 | T1_2>;
        Any: <TRules extends Rule<any, any>[]>(...rules: TRules) => Rule<Rule.T0<TRules[number]>, Rule.T1<TRules[number]>>;
        All: {
            <T0_7, T1_3, T2, T3, T4, T5>(rule0: Rule<T0_7, T1_3>, rule1: Rule<T1_3, T2>, rule2: Rule<T2, T3>, rule3: Rule<T3, T4>, rule4: Rule<T4, T5>): Rule<T0_7, T5>;
            <T0_8, T1_4, T2_1, T3_1, T4_1>(rule0: Rule<T0_8, T1_4>, rule1: Rule<T1_4, T2_1>, rule2: Rule<T2_1, T3_1>, rule3: Rule<T3_1, T4_1>): Rule<T0_8, T4_1>;
            <T0_9, T1_5, T2_2, T3_2>(rule0: Rule<T0_9, T1_5>, rule1: Rule<T1_5, T2_2>, rule2: Rule<T2_2, T3_2>): Rule<T0_9, T3_2>;
            <T0_10, T1_6, T2_3>(rule0: Rule<T0_10, T1_6>, rule1: Rule<T1_6, T2_3>): Rule<T0_10, T2_3>;
        };
        Capture: <T0_11, T1_7, T2_4>(rule: Rule<T0_11, T1_7>, hook: (text: string, state: T1_7) => T2_4) => Rule<T0_11, T2_4>;
        Before: <T0_12, T1_8, T2_5>(rule: Rule<T1_8, T2_5>, hook: (state: T0_12) => T1_8) => Rule<T0_12, T2_5>;
        After: <T0_13, T1_9, T2_6>(rule: Rule<T0_13, T1_9>, hook: (state: T0_13, newState: T1_9) => T2_6) => Rule<T0_13, T2_6>;
        Plus: <T0_14>(rule: Rule<T0_14, T0_14>) => Rule<T0_14, T0_14>;
        Star: <T0_15, T1_10>(rule: Rule<T0_15, T1_10>) => Rule<T0_15, T0_15 | T1_10>;
        Ignore: <T0_16>(ignoreRule: Rule<T0_16, T0_16>) => <T1_11>(rule: Rule<T0_16, T1_11>) => Rule<T0_16, T1_11>;
        GlobalIgnore: <T0_17>(ignoreRule: Rule<T0_17, T0_17>) => <T1_12>(rule: Rule<T0_17, T1_12>) => Rule<T0_17, T1_12>;
        Constant: <T0_18 = any>(str: string) => Rule<T0_18, T0_18>;
        Rename: (id: string) => <T0_19, T1_13>(rule: Rule<T0_19, T1_13>) => Rule<T0_19, T1_13>;
        Map: <T0_20, T1_14, T2_7>(rule: Rule<T0_20, T1_14>, f: (text: string, state: T1_14, $: Rule.Context) => [text: string, state: T2_7, $: Rule.Context] | null) => Rule<T0_20, T2_7>;
        Repeat: (n: number) => <T0_21>(rule: Rule<T0_21, T0_21>) => Rule<T0_21, T0_21>;
        Repeat_n: (n: number) => <T0_21>(rule: Rule<T0_21, T0_21>) => Rule<T0_21, T0_21>;
        Repeat_n0_n1: (n0: number, n1: number) => <T0_22>(rule: Rule<T0_22, T0_22>) => Rule<T0_22, T0_22>;
        Placeholder: <T0_23 = any>(n: number) => Rule<T0_23, T0_23>;
        Placeholder_0: <T0_24 = any>() => Rule<T0_24, T0_24>;
        Placeholder_1: <T0_25 = any>() => Rule<T0_25, T0_25>;
        Placeholder_n: <T0_23 = any>(n: number) => Rule<T0_23, T0_23>;
    };
    Grammar: {
        Json: <T0_26 = any>() => Rule<T0_26, import("./Grammar/JsonGrammar").Json>;
        JsonAst: <T0_27 = any>() => Rule<T0_27, import("../Ast/JsonAst").Json>;
        Abi: Rule<any, import("./Grammar/AbiGrammar").Abi>;
    };
};
export { StringParser };
export default StringParser;
