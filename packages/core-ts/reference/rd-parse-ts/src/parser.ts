import {
  T,
  $placeholder,
  $applyL,
} from 'lib'

interface Rule<TStack extends any[] = any[]> {
  _TStack?: TStack;
  ($: Context): Context;
}
declare namespace Rule {
  type Maybe<TStack extends any[] = any[]> = Rule<TStack> | string | RegExp;
  namespace Maybe {
    type TStack<TRuleMaybe> = (
      TRuleMaybe extends RegExp ? 
      string[] :
      TRuleMaybe extends string ?
      [] :
      TRuleMaybe extends Rule.Maybe<infer TStack> ? 
      TStack : 
      never
    );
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

let locAt: (text: string, newPos: number, lastSeen: Context.TextLocation) => [seen: Context.TextLocation][0];
locAt = (text, newPos, { pos, line, column }) => {
  while (pos < newPos) {
    const ch = text[pos++];
    if (ch === '\n') {
      column = 1;
      line++;
    }
    else column++;
  }
  return { pos, line, column };
}

let markSeen: ($: Context) => void;
markSeen = $ => {
  if ($.iText > $.lastSeen.pos) {
    $.lastSeen = locAt($.text, $.iText, $.lastSeen);
  }
};

let newContext: (text: string, pos?: number) => Context;
newContext = (text, pos = 0) => ({
  text,
  ignoreRuleStack: [],
  semanticStack: [],
  iSemanticStack: 0,
  lastSeen: locAt(text, pos, { pos: 0, line: 1, column: 1 }),
  iText: pos,
});


class Parser<TGrammar extends any[]> {
  Grammar: Rule<TGrammar>;
  pos: number;
  partial: boolean;
  constructor(Grammar: Rule<TGrammar>, pos: number = 0, partial: boolean = false) {
    this.Grammar = Grammar;
    this.pos = pos;
    this.partial = partial;
  }
  parse: (text: string) => TGrammar[0] = (
    text => {
      if (typeof text !== 'string') {
        throw new Error('Parsing function expects a string input');
      }
  
      const $ = newContext(text, this.pos);
      const $next = this.Grammar($);
  
      if ($ === $next || !this.partial && $next.iText < text.length) {
        // No match or haven't consumed the whole input
        throw new Error(`Unexpected token at ${$.lastSeen.line}:${$.lastSeen.column}. Remainder: ${text.slice($.lastSeen.pos)}`);
      }
  
      return $.semanticStack[0];
    }
  )
}

let parse: <TGrammar extends any[]>(Grammar: Rule<TGrammar>, pos?: number, partial?: boolean) => (text: string) => TGrammar[0];
parse = (Grammar, pos = 0, partial = false) => {
  return text => {
    if (typeof text !== 'string') {
      throw new Error('Parsing function expects a string input');
    }

    const $ = newContext(text, pos);
    const $next = Grammar($);

    if ($ === $next || !partial && $next.iText < text.length) {
      // No match or haven't consumed the whole input
      throw new Error(`Unexpected token at ${$.lastSeen.line}:${$.lastSeen.column}. Remainder: ${text.slice($.lastSeen.pos)}`);
    }

    return $.semanticStack[0];
  }
}

let RegexToken: (pattern: RegExp) => Rule<string[]>;
RegexToken = pattern => $ => {
  markSeen($);

  const match = pattern.exec($.text.substring($.iText));
  if (!match) return $;

  // Token is matched -> push all captures to the stack and return the match
  const $next: Context = {
    ...$,
    iText: $.iText + match[0].length,
  };

  for (let i = 1; i < match.length; i++) {
    $.semanticStack[$next.iSemanticStack++] = match[i];
  }

  return $next;
};

let StringToken: (pattern: string) => Rule<[]>;
StringToken = pattern => $ => {
  markSeen($);
  if ($.text.startsWith(pattern, $.iText)) {
    return {
      ...$,
      iText: $.iText + pattern.length
    };
  }
  return $;
}

let Use: (rule: Rule.Maybe) => Rule;
Use = (rule) => {
  if (typeof(rule) === 'function') return rule;
  if (rule instanceof RegExp) return RegexToken(rule);
  if (typeof(rule) === 'string') return StringToken(rule);
  throw new Error('Invalid rule');
};
let $Use: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Rule.Maybe.TStack<TRule>>;;
$Use = $placeholder(Use);

let Ignore: (toIgnore: Rule.Maybe | null, rule: Rule.Maybe) => Rule;
Ignore = (ignoreRule, ruleMaybe) => {
  let rule = Use(ruleMaybe);
  if (ignoreRule !== null) {
    ignoreRule = Ignore(null, Plus(ignoreRule));
  }
  return $applyL(ignoreRule)(ignoreRule => (
    $ => {
      const $cur = ignoreRule ? ignoreRule($) : $;
  
      $.ignoreRuleStack.push(ignoreRule);
      const $next = rule($cur);
      $.ignoreRuleStack.pop();
  
      return $next === $cur ? $ : ignoreRule ? ignoreRule($next) : $next;
    }
  ));
}
let $Ignore: <TRule extends Rule.Maybe>(toIgnore: Rule.Maybe | null, rule: TRule) => Rule<Rule.Maybe.TStack<TRule>>;
$Ignore = $placeholder(Ignore);

let skipIgnored: Rule;
skipIgnored = $ => {
  if (!$.ignoreRuleStack.length) return $;
  const ignoreRule = $.ignoreRuleStack[$.ignoreRuleStack.length - 1];
  return ignoreRule ? ignoreRule($) : $;
};

// Match a sequence of rules left to right
let All: <TRules extends Rule.Maybe[]>(...rules: TRules) => Rule<T.Tuple.Flatten<{[I in keyof TRules]: Rule.Maybe.TStack<TRules[I]>}> extends infer TStack ? T.Any.Cast<TStack, any[]> : never>;
All = (...ruleMaybes) => {
  let rules = ruleMaybes.map(Use);
  return $ => {
    let $cur = $;
    for (let i = 0; i < rules.length; i++) {
      const $before = i > 0 ? skipIgnored($cur) : $cur;

      const $after = rules[i]($before);
      if ($after === $before) return $;   // if one rule fails: fail all

      if ($after.iText > $before.iText || $after.iSemanticStack > $before.iSemanticStack) {
        // Prevent adding whitespace if matched an optional rule last
        // Consequently All will fail if all the rules don't make any progress and don't put anything on stack
        $cur = $after;
      }
    }
    return $cur;
  };
};

// Match any of the rules with left-to-right preference
let Any: <TRuleMaybes extends Rule.Maybe[]>(...rules: TRuleMaybes) => Rule<Rule.Maybe.TStack<TRuleMaybes[number]>>;
Any = (...ruleMaybes) => {
  let rules = ruleMaybes.map(Use);
  return $ => {
    for (let i = 0; i < rules.length; i++) {
      const $next = rules[i]($);
      if ($next !== $) return $next;    // when one rule matches: return the match
    }
    return $;
  };
};

// Match a rule 1 or more times
let Plus: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Rule.Maybe.TStack<TRule>[number][]>;
Plus = (ruleMaybe) => {
  let rule = Use(ruleMaybe);
  return $ => {
    while (true) {
      const $cur = skipIgnored($);
      const $next = rule($cur);
      if ($next === $cur) return $;
      $ = $next;
    }
  };
};

// Match a rule optionally
let Optional: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Rule.Maybe.TStack<TRule>[number][] extends infer T ? T.Any.Cast<T, any[]> : never>;
//let Optional: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Partial<Rule.Maybe.TStack<TRule>> extends infer T ? T.Any.Cast<T, any[]> : never>;
Optional = (ruleMaybe) => {
  let rule = Use(ruleMaybe);
  return $ => {
    const $next = rule($);
    if ($next !== $) return $next;

    // Otherwise return a shallow copy of the state to still indicate a match
    return {...$};
  };
};

let Node: <TRuleMaybe extends Rule.Maybe, T0>(rule: TRuleMaybe, reducer: (stack: Rule.Maybe.TStack<TRuleMaybe>, $: Context, $next: Context) => T0) => Rule<[T0]>;
Node = (ruleMaybe, reducer) => {
  let rule = Use(ruleMaybe);
  return $ => {
    const $next = rule($);
    if ($next === $) return $;

    // We have a match
    const node = reducer($.semanticStack.slice($.iSemanticStack, $next.iSemanticStack) as any, $, $next);
    $next.iSemanticStack = $.iSemanticStack;
    if (node !== null) $.semanticStack[$next.iSemanticStack++] = node;

    return $next;
  };
};

let Star: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Rule.Maybe.TStack<TRule>[number][] extends infer T ? T.Any.Cast<T, any[]> : never>;
//let Star: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Partial<Rule.Maybe.TStack<TRule>[number][]> extends infer T ? T.Any.Cast<T, any[]> : never>;
Star = rule => Optional(Plus(rule));

export {
  Rule,
  Context,
  newContext,
  Parser,
  parse,
  RegexToken,
  StringToken,
  $Use as Use,
  $Ignore as Ignore,
  All,
  Any,
  Plus,
  Optional,
  Node,
  Star,
}
export default Parser