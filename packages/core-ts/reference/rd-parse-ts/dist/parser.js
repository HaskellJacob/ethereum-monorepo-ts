"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Star = exports.Node = exports.Optional = exports.Plus = exports.Any = exports.All = exports.Ignore = exports.Use = exports.StringToken = exports.RegexToken = exports.parse = exports.Parser = exports.newContext = void 0;
var lib_1 = require("lib");
var locAt;
locAt = function (text, newPos, _a) {
    var pos = _a.pos, line = _a.line, column = _a.column;
    while (pos < newPos) {
        var ch = text[pos++];
        if (ch === '\n') {
            column = 1;
            line++;
        }
        else
            column++;
    }
    return { pos: pos, line: line, column: column };
};
var markSeen;
markSeen = function ($) {
    if ($.iText > $.lastSeen.pos) {
        $.lastSeen = locAt($.text, $.iText, $.lastSeen);
    }
};
var newContext;
exports.newContext = newContext;
exports.newContext = newContext = function (text, pos) {
    if (pos === void 0) { pos = 0; }
    return ({
        text: text,
        ignoreRuleStack: [],
        semanticStack: [],
        iSemanticStack: 0,
        lastSeen: locAt(text, pos, { pos: 0, line: 1, column: 1 }),
        iText: pos,
    });
};
var Parser = /** @class */ (function () {
    function Parser(Grammar, pos, partial) {
        var _this = this;
        if (pos === void 0) { pos = 0; }
        if (partial === void 0) { partial = false; }
        this.parse = (function (text) {
            if (typeof text !== 'string') {
                throw new Error('Parsing function expects a string input');
            }
            var $ = newContext(text, _this.pos);
            var $next = _this.Grammar($);
            if ($ === $next || !_this.partial && $next.iText < text.length) {
                // No match or haven't consumed the whole input
                throw new Error("Unexpected token at ".concat($.lastSeen.line, ":").concat($.lastSeen.column, ". Remainder: ").concat(text.slice($.lastSeen.pos)));
            }
            return $.semanticStack[0];
        });
        this.Grammar = Grammar;
        this.pos = pos;
        this.partial = partial;
    }
    return Parser;
}());
exports.Parser = Parser;
var parse;
exports.parse = parse;
exports.parse = parse = function (Grammar, pos, partial) {
    if (pos === void 0) { pos = 0; }
    if (partial === void 0) { partial = false; }
    return function (text) {
        if (typeof text !== 'string') {
            throw new Error('Parsing function expects a string input');
        }
        var $ = newContext(text, pos);
        var $next = Grammar($);
        if ($ === $next || !partial && $next.iText < text.length) {
            // No match or haven't consumed the whole input
            throw new Error("Unexpected token at ".concat($.lastSeen.line, ":").concat($.lastSeen.column, ". Remainder: ").concat(text.slice($.lastSeen.pos)));
        }
        return $.semanticStack[0];
    };
};
var RegexToken;
exports.RegexToken = RegexToken;
exports.RegexToken = RegexToken = function (pattern) { return function ($) {
    markSeen($);
    var match = pattern.exec($.text.substring($.iText));
    if (!match)
        return $;
    // Token is matched -> push all captures to the stack and return the match
    var $next = __assign(__assign({}, $), { iText: $.iText + match[0].length });
    for (var i = 1; i < match.length; i++) {
        $.semanticStack[$next.iSemanticStack++] = match[i];
    }
    return $next;
}; };
var StringToken;
exports.StringToken = StringToken;
exports.StringToken = StringToken = function (pattern) { return function ($) {
    markSeen($);
    if ($.text.startsWith(pattern, $.iText)) {
        return __assign(__assign({}, $), { iText: $.iText + pattern.length });
    }
    return $;
}; };
var Use;
Use = function (rule) {
    if (typeof (rule) === 'function')
        return rule;
    if (rule instanceof RegExp)
        return RegexToken(rule);
    if (typeof (rule) === 'string')
        return StringToken(rule);
    throw new Error('Invalid rule');
};
var $Use;
exports.Use = $Use;
;
exports.Use = $Use = (0, lib_1.$placeholder)(Use);
var Ignore;
Ignore = function (ignoreRule, ruleMaybe) {
    var rule = Use(ruleMaybe);
    if (ignoreRule !== null) {
        ignoreRule = Ignore(null, Plus(ignoreRule));
    }
    return (0, lib_1.$applyL)(ignoreRule)(function (ignoreRule) { return (function ($) {
        var $cur = ignoreRule ? ignoreRule($) : $;
        $.ignoreRuleStack.push(ignoreRule);
        var $next = rule($cur);
        $.ignoreRuleStack.pop();
        return $next === $cur ? $ : ignoreRule ? ignoreRule($next) : $next;
    }); });
};
var $Ignore;
exports.Ignore = $Ignore;
exports.Ignore = $Ignore = (0, lib_1.$placeholder)(Ignore);
var skipIgnored;
skipIgnored = function ($) {
    if (!$.ignoreRuleStack.length)
        return $;
    var ignoreRule = $.ignoreRuleStack[$.ignoreRuleStack.length - 1];
    return ignoreRule ? ignoreRule($) : $;
};
// Match a sequence of rules left to right
var All;
exports.All = All;
exports.All = All = function () {
    var ruleMaybes = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        ruleMaybes[_i] = arguments[_i];
    }
    var rules = ruleMaybes.map(Use);
    return function ($) {
        var $cur = $;
        for (var i = 0; i < rules.length; i++) {
            var $before = i > 0 ? skipIgnored($cur) : $cur;
            var $after = rules[i]($before);
            if ($after === $before)
                return $; // if one rule fails: fail all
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
var Any;
exports.Any = Any;
exports.Any = Any = function () {
    var ruleMaybes = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        ruleMaybes[_i] = arguments[_i];
    }
    var rules = ruleMaybes.map(Use);
    return function ($) {
        for (var i = 0; i < rules.length; i++) {
            var $next = rules[i]($);
            if ($next !== $)
                return $next; // when one rule matches: return the match
        }
        return $;
    };
};
// Match a rule 1 or more times
var Plus;
exports.Plus = Plus;
exports.Plus = Plus = function (ruleMaybe) {
    var rule = Use(ruleMaybe);
    return function ($) {
        while (true) {
            var $cur = skipIgnored($);
            var $next = rule($cur);
            if ($next === $cur)
                return $;
            $ = $next;
        }
    };
};
// Match a rule optionally
var Optional;
exports.Optional = Optional;
//let Optional: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Partial<Rule.Maybe.TStack<TRule>> extends infer T ? T.Any.Cast<T, any[]> : never>;
exports.Optional = Optional = function (ruleMaybe) {
    var rule = Use(ruleMaybe);
    return function ($) {
        var $next = rule($);
        if ($next !== $)
            return $next;
        // Otherwise return a shallow copy of the state to still indicate a match
        return __assign({}, $);
    };
};
var Node;
exports.Node = Node;
exports.Node = Node = function (ruleMaybe, reducer) {
    var rule = Use(ruleMaybe);
    return function ($) {
        var $next = rule($);
        if ($next === $)
            return $;
        // We have a match
        var node = reducer($.semanticStack.slice($.iSemanticStack, $next.iSemanticStack), $, $next);
        $next.iSemanticStack = $.iSemanticStack;
        if (node !== null)
            $.semanticStack[$next.iSemanticStack++] = node;
        return $next;
    };
};
var Star;
exports.Star = Star;
//let Star: <TRule extends Rule.Maybe>(rule: TRule) => Rule<Partial<Rule.Maybe.TStack<TRule>[number][]> extends infer T ? T.Any.Cast<T, any[]> : never>;
exports.Star = Star = function (rule) { return Optional(Plus(rule)); };
exports.default = Parser;
