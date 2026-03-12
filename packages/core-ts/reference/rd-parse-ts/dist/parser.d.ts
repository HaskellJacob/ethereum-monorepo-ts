import { T } from 'lib';
interface Rule<TStack extends any[] = any[]> {
    _TStack?: TStack;
    ($: Context): Context;
}
declare namespace Rule {
    type Maybe<TStack extends any[] = any[]> = Rule<TStack> | string | RegExp;
    namespace Maybe {
        type TStack<TRuleMaybe> = (TRuleMaybe extends RegExp ? string[] : TRuleMaybe extends string ? [
        ] : TRuleMaybe extends Rule.Maybe<infer TStack> ? TStack : never);
    }
}
interface Context {
    text: string;
    ignoreRuleStack: (Rule | null)[];
    semanticStack: any[];
    iSemanticStack: number;
    lastSeen: Context.TextLocation;
    iText: number;
}
declare namespace Context {
    interface TextLocation {
        pos: number;
        line: number;
        column: number;
    }
}
declare let newContext: (text: string, pos?: number) => Context;
declare class Parser<TGrammar extends any[]> {
    Grammar: Rule<TGrammar>;
    pos: number;
    partial: boolean;
    constructor(Grammar: Rule<TGrammar>, pos?: number, partial?: boolean);
    parse: (text: string) => TGrammar[0];
}
declare let parse: <TGrammar extends any[]>(Grammar: Rule<TGrammar>, pos?: number, partial?: boolean) => (text: string) => TGrammar[0];
declare let RegexToken: (pattern: RegExp) => Rule<string[]>;
declare let StringToken: (pattern: string) => Rule<[]>;
declare let $Use: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Rule.Maybe.TStack<TRule>>;
declare let $Ignore: <TRule extends Rule.Maybe>(toIgnore: Rule.Maybe | null, rule: TRule) => Rule<Rule.Maybe.TStack<TRule>>;
declare let All: <TRules extends Rule.Maybe[]>(...rules: TRules) => Rule<T.Tuple.Flatten<{
    [I in keyof TRules]: Rule.Maybe.TStack<TRules[I]>;
}> extends infer TStack ? T.Any.Cast<TStack, any[]> : never>;
declare let Any: <TRuleMaybes extends Rule.Maybe[]>(...rules: TRuleMaybes) => Rule<Rule.Maybe.TStack<TRuleMaybes[number]>>;
declare let Plus: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Rule.Maybe.TStack<TRule>[number][]>;
declare let Optional: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Rule.Maybe.TStack<TRule>[number][] extends infer T ? T.Any.Cast<T, any[]> : never>;
declare let Node: <TRuleMaybe extends Rule.Maybe, T0>(rule: TRuleMaybe, reducer: (stack: Rule.Maybe.TStack<TRuleMaybe>, $: Context, $next: Context) => T0) => Rule<[T0]>;
declare let Star: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Rule.Maybe.TStack<TRule>[number][] extends infer T ? T.Any.Cast<T, any[]> : never>;
export { Rule, Context, newContext, Parser, parse, RegexToken, StringToken, $Use as Use, $Ignore as Ignore, All, Any, Plus, Optional, Node, Star, };
export default Parser;
