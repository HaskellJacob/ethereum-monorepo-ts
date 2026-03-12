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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rule = void 0;
var core_1 = require("@packages/core");
var RuleInternalKeys = {
    Rule: Symbol(),
};
var _ = RuleInternalKeys;
var Rule = (function () {
    var Rule;
    Rule = core_1.$.Constructor(function (id, f, childRules) {
        var rule = newRule(id, f);
        if (childRules) {
            childRules.forEach(function (childRule) {
                childRule.parentRule = rule;
                rule.childRules.push(childRule);
            });
        }
        return rule;
    });
    return Rule;
})();
exports.Rule = Rule;
var errorStack = null;
var newRule = (function (id, f) {
    var Rule = (function () {
        return function (text, state, $) { return (($.ignoreRules.length == 0) ?
            f(text, state, $) :
            (function () {
                var didIgnore = true;
                while (didIgnore) {
                    didIgnore = false;
                    for (var i = 0, n = $.ignoreRules.length; i ^ n; i++) {
                        var ignoreRule = $.ignoreRules[i];
                        var r = ignoreRule(text, state, { ignoreRules: [] });
                        if (r) {
                            text = r[0];
                            state = r[1];
                            didIgnore = true;
                            break;
                        }
                    }
                }
                return f(text, state, $);
            })()); };
    })();
    Rule[_.Rule] = true;
    Rule.id = id;
    Rule.parentRule = null;
    Rule.childRules = [];
    return Rule;
});
newRule =
    core_1.$.applyL(newRule)(function (newRule) { return function (id, f) {
        var rule = newRule(id, function (text, state, $) {
            var r = f(text, state, $);
            if (r) {
                return r;
            }
            if (!errorStack || text.length < errorStack[1].length) {
                var rules = [];
                var parentRule = rule;
                while (parentRule.parentRule) {
                    rules.push(parentRule);
                    if (parentRule.parentRule)
                        parentRule = parentRule.parentRule;
                    else
                        break;
                }
                rules.push(parentRule);
                if (!errorStack || rules.length > errorStack[0].length)
                    errorStack = [rules, text, state, $];
                errorStack[1] = text;
                errorStack[2] = state;
                errorStack[3] = $;
            }
            return r;
        });
        return rule;
    }; });
var Y;
Y = function (gen) {
    var xx;
    return 0 ||
        (function (x) { return x(x); })(core_1.$.create(function (x) { return (xx = new Rule('...', function () {
            var as = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                as[_i] = arguments[_i];
            }
            return x(x).apply(void 0, as);
        }),
            gen(xx)); }));
};
var Y_;
Y_ = function (gen) {
    var xx;
    return 0 ||
        (function (x) { return x(x, 0); })(core_1.$.create(function (x, i) { return (xx = new Rule('...', function () {
            var as = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                as[_i] = arguments[_i];
            }
            return x(x, i + 1).apply(void 0, as);
        }),
            gen(xx, i)); }));
};
var Char = (function (alphabet) {
    return function () {
        return new Rule("Char(\"".concat(alphabet, "\")"), function (text, state, $) { return ((text.length > 0 && alphabet.indexOf(text.charAt(0)) > -1) ?
            [text.substr(1), state, $] :
            null); });
    };
});
var NotChar = (function (alphabet) {
    return function () {
        return new Rule("NotChar(\"".concat(alphabet, "\")"), function (text, state, $) { return ((text.length > 0 && alphabet.indexOf(text.charAt(0)) == -1) ?
            [text.substr(1), state, $] :
            null); });
    };
});
var EOF = (function () {
    return new Rule('EOF', function (text, state, $) { return ((text === "") ? [text, state, $] : null); });
});
var Terminator = (function () {
    return new Rule('Terminator', function (text, state, $) { return (['', state, $]); });
});
var Optional = (function (rule) {
    return new Rule('Optional', function (text, state, $) { return (rule(text, state, $) || [text, state, $]); }, [rule]);
});
function Any() {
    var rules = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        rules[_i] = arguments[_i];
    }
    return 0 ||
        new Rule('Any', function (text, state, $) {
            var r = null;
            for (var i = 0, n = rules.length; i ^ n; i++) {
                var rule = rules[i];
                r = rule(text, state, $);
                if (r)
                    return r;
            }
            return r;
        }, rules);
}
function All() {
    var rules = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        rules[_i] = arguments[_i];
    }
    return 0 ||
        new Rule('All', function (text, state, $) {
            var r = null;
            for (var i = 0, n = rules.length; i ^ n; i++) {
                var rule = rules[i];
                r = rule(text, state, $);
                if (!r)
                    return r;
                text = r[0];
                state = r[1];
            }
            return [text, state, $];
        }, rules);
}
var Capture = (function (rule, hook) {
    return new Rule('Capture', function (text, state, $) {
        var r = rule(text, state, $);
        if (r) {
            var t = r[0], s = r[1];
            return [t, hook(text.substr(0, text.length - t.length), s), $];
        }
        return r;
    }, [rule]);
});
var Before = (function (rule, hook) {
    return new Rule('Before', function (text, state, $) { return (rule(text, hook(state), $)); }, [rule]);
});
var After = (function (rule, hook) {
    return new Rule('After', function (text, state, $) {
        var r = rule(text, state, $);
        if (r) {
            return [r[0], hook(state, r[1]), $];
        }
        return r;
    }, [rule]);
});
var Node = (function (id, childRules) {
    if (childRules === void 0) { childRules = []; }
    return function () {
        return new Rule(id, function () {
            var _ = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                _[_i] = arguments[_i];
            }
            return _;
        }, childRules);
    };
});
var alias = (function (id, childRules) {
    if (childRules === void 0) { childRules = []; }
    return function (rule) { return new Rule(id, rule, childRules); };
});
var Alias = (function (ruleAlias) {
    return function (rule) {
        return new Rule('Alias', rule, [ruleAlias(rule), rule]);
    };
});
var Define = (function (ruleAlias) {
    return function (rule) {
        return new Rule('Define', rule, [ruleAlias(rule), rule]);
    };
});
var Rename = (function (ruleAlias) {
    return function (rule) {
        var newRule;
        newRule = ruleAlias(rule);
        rule.parentRule = newRule;
        return newRule;
    };
});
var Plus = (function (rule) {
    return Define(alias('Plus', [rule]))(Y(function (Plus) { return (
    //Plus.id = '...',
    Any(All(rule, Plus), rule)); }));
});
var Star = (function (rule) {
    return Define(alias('Star', [rule]))(Optional(Plus(rule)));
});
var Ignore = (function (ignoreRule) {
    return function (rule) {
        return Rename(alias('Ignore', [ignoreRule, rule]))(Y(function (Ignore) { return (Any(All(ignoreRule, Ignore), rule)); }));
    };
});
var GlobalIgnore = (function (ignoreRule) {
    return function (rule) {
        return Rename(alias('GlobalIgnore', [ignoreRule, rule]))(new Rule(rule.id, function (text, state, $) { return (rule(text, state, __assign(__assign({}, $), { ignoreRules: $.ignoreRules.concat([ignoreRule]) }))); }));
    };
});
var Constant = (function (str) {
    return function () {
        return new Rule("Constant(\"".concat(str, "\")"), function (text, state, $) { return ((text.substr(0, str.length) === str) ?
            [text.substr(str.length), state, $] :
            null); });
    };
});
var Map = (function (rule, f) {
    return new Rule('Map', function (text, state, $) {
        var r0 = rule(text, state, $);
        if (r0) {
            var r1 = f.apply(void 0, r0);
            return r1;
        }
        return null;
    }, [rule]);
});
var Repeat_n = (function (n) {
    return function (rule) {
        return Rename(alias("Repeat_n(".concat(n, ")"), [rule]))(Y_(function (Repeat, i) { return (i + 1 < n ?
            All(rule, Repeat) :
            rule); }));
    };
});
var Repeat_n0_n1 = (function (n0, n1) {
    return function (rule) {
        return Rename(alias("Repeat_n0_n1(".concat(n0, ",").concat(n1, ")"), [rule]))(Y_(function (Repeat, i) { return ((i + 1 < n0) ?
            All(rule, Repeat) :
            (i + 1 < n1) ?
                Any(All(rule, Repeat), rule) :
                rule); }));
    };
});
var Placeholder_0 = (function () {
    return new Rule('Placeholder(0)', function () {
        var _ = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            _[_i] = arguments[_i];
        }
        return _;
    });
});
var Placeholder_1 = (function () {
    return new Rule('Placeholder(1)', function (text, state, $) { return [text.substring(1), state, $]; });
});
var Placeholder_n = (function (n) {
    return function () {
        return Rename(alias("Placeholder(".concat(n, ")")))(Repeat_n(n)(Placeholder_1()));
    };
});
var parse = (function (Grammar, text, state) {
    var r = Grammar(text, state, { ignoreRules: [] });
    if (r) {
        return r[1];
    }
    var showErrorStack = function () {
        if (errorStack) {
            var rules = errorStack[0], args = errorStack.slice(1);
            console.error(JSON.stringify(__spreadArray([rules.map(stringify)], args, true), null, 2));
        }
    };
    showErrorStack();
    errorStack = null;
    throw new Error('The text cannot be parsed.');
});
var stringify = (function (rule) {
    var childRules = rule.childRules /* = []*/;
    if (childRules.length == 0)
        return 0 ||
            rule.id;
    return 0 ||
        "".concat(rule.id, "[").concat(childRules.map(function (childRule) { return stringify(childRule); }).join(','), "]");
});
Rule.parse = parse;
Rule.stringify = stringify;
Rule.alias = alias;
Rule.Y = Y;
Rule.Char = Char;
Rule.NotChar = NotChar;
Rule.EOF = EOF;
Rule.Terminator = Terminator;
Rule.Optional = Optional;
Rule.Any = Any;
Rule.All = All;
Rule.Capture = Capture;
Rule.Before = Before;
Rule.After = After;
Rule.Alias = Alias;
Rule.Define = Define;
Rule.Rename = Rename;
Rule.Node = Node;
Rule.Plus = Plus;
Rule.Star = Star;
Rule.Ignore = Ignore;
Rule.GlobalIgnore = GlobalIgnore;
Rule.Constant = Constant;
Rule.Map = Map;
Rule.Repeat_n = Repeat_n;
Rule.Repeat_n0_n1 = Repeat_n0_n1;
Rule.Placeholder_0 = Placeholder_0;
Rule.Placeholder_1 = Placeholder_1;
Rule.Placeholder_n = Placeholder_n;
exports.default = Rule;
