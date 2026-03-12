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
var Y_1 = require("lib/Y");
var errorStack = null;
var newRule;
newRule = (function (id, f) {
    return core_1.$.T.Object.assign((function (text, state, $) { return ($.ignoreRules.length == 0 ?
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
        })()); }), core_1.$.create({
        id: id,
        parent: null,
    }));
});
newRule =
    core_1.$.applyL(newRule)(function (newRule) { return function (id, f) {
        var rule = newRule(id, function (bytes, state, $) {
            var r = f(bytes, state, $);
            if (r) {
                return r;
            }
            if (!errorStack || bytes.length < errorStack[1].length) {
                var rules = [];
                var parentRule = rule;
                while (parentRule.parent) {
                    rules.push(parentRule);
                    if (parentRule.parent)
                        parentRule = parentRule.parent;
                    else
                        break;
                }
                rules.push(parentRule);
                errorStack = [rules, bytes, state, $];
            }
            return r;
        });
        return rule;
    }; });
var Recurse;
Recurse = function (gen) {
    var xx;
    var gen_xx;
    return 0 ||
        (function (x) { return x(x); })(core_1.$.create(function (x) { return (xx = (function () {
            var as = [];
            for (var _i = 0; _i < arguments.length; _i++) {
                as[_i] = arguments[_i];
            }
            return x(x).apply(void 0, as);
        }),
            gen_xx = gen(xx),
            xx.parent = gen_xx,
            gen_xx); }));
};
var Char;
Char = (function (alphabet) {
    return Rule.new("Char(\"".concat(alphabet, "\")"), function (text, state, $) { return ((text.length > 0 && alphabet.indexOf(text.charAt(0)) > -1) ? [text.substr(1), state, $] : null); });
});
var NotChar;
NotChar = (function (alphabet) {
    return Rule.new("NotChar(\"".concat(alphabet, "\")"), function (text, state, $) { return ((text.length > 0 && alphabet.indexOf(text.charAt(0)) == -1) ? [text.substr(1), state, $] : null); });
});
var EOF;
EOF = (function () {
    return Rule.new('EOF', function (text, state, $) { return (text === "" ? [text, state, $] : null); });
});
var Terminator;
Terminator = (function () {
    return Rule.new('Terminator', function (text, state, $) { return (['', state, $]); });
});
var Optional;
Optional = (function (rule) {
    return core_1.$.applyL(Rule.new("Optional(".concat(rule.id, ")"), function (text, state, $) { return (rule(text, state, $) || [text, state, $]); }))(function (newRule) { return (rule.parent = newRule, newRule); });
});
function Any() {
    var rules = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        rules[_i] = arguments[_i];
    }
    return 0 ||
        core_1.$.applyL(Rule.new("Any(".concat(rules.map(function (rule) { return rule.id; }).join(','), ")"), function (text, state, $) {
            var r = null;
            for (var i = 0, n = rules.length; i ^ n; i++) {
                var rule = rules[i];
                r = rule(text, state, $);
                if (r)
                    return r;
            }
            return r;
        }))(function (newRule) { return (rules.forEach(function (rule) { return rule.parent = newRule; }), newRule); });
}
function All() {
    var rules = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        rules[_i] = arguments[_i];
    }
    return 0 ||
        core_1.$.applyL(Rule.new("All(".concat(rules.map(function (rule) { return rule.id; }).join(','), ")"), function (text, state, $) {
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
        }))(function (newRule) { return (rules.forEach(function (rule) { return rule.parent = newRule; }), newRule); });
}
var Capture;
Capture = (function (rule, hook) {
    return core_1.$.applyL(Rule.new("Capture(".concat(rule.id, ")"), function (text, state, $) {
        var r = rule(text, state, $);
        if (r) {
            var t = r[0], s = r[1];
            return [t, hook(text.substr(0, text.length - t.length), s), $];
        }
        return r;
    }))(function (newRule) { return (rule.parent = newRule, newRule); });
});
var Before;
Before = (function (rule, hook) {
    return core_1.$.applyL(Rule.new("Before(".concat(rule.id, ")"), function (text, state, $) { return (rule(text, hook(state), $)); }))(function (newRule) { return (rule.parent = newRule, newRule); });
});
var After;
After = (function (rule, hook) {
    return core_1.$.applyL(Rule.new("After(".concat(rule.id, ")"), function (text, state, $) {
        var r = rule(text, state, $);
        if (r) {
            return [r[0], hook(state, r[1]), $];
        }
        return r;
    }))(function (newRule) { return (rule.parent = newRule, newRule); });
});
var Plus;
Plus = (function (rule) {
    return core_1.$.applyL((0, Y_1.Y)(function (Plus) { return (Any(All(rule, Plus), rule)); }))(core_1.$.applyR(function (_) { return Rename("Plus(".concat(rule.id, ")"))(_); }))(function (newRule) { return (rule.parent = newRule, newRule); });
});
var Star;
Star = (function (rule) {
    return core_1.$.applyL(Optional(Plus(rule)))(core_1.$.applyR(function (_) { return Rename("Star(".concat(rule.id, ")"))(_); }))(function (newRule) { return (rule.parent = newRule, newRule); });
});
var Ignore;
Ignore = (function (ignoreRule) {
    return function (rule) {
        return core_1.$.applyL((0, Y_1.Y)(function (Ignore) { return (Any(All(ignoreRule, Ignore), rule)); }))(core_1.$.applyR(function (_) { return Rename("Ignore(".concat(ignoreRule.id, ")(").concat(rule.id, ")"))(_); }))(function (newRule) { return (rule.parent = newRule, ignoreRule.parent = newRule, newRule); });
    };
});
var GlobalIgnore;
GlobalIgnore = (function (ignoreRule) {
    return function (rule) {
        return core_1.$.applyL(Rule.new(rule.id, function (text, state, $) { return (rule(text, state, __assign(__assign({}, $), { ignoreRules: $.ignoreRules.concat([ignoreRule]) }))); }))(core_1.$.applyR(function (_) { return Rename("GlobalIgnore(".concat(ignoreRule.id, ")(").concat(rule.id, ")"))(_); }))(function (newRule) { return (rule.parent = newRule, ignoreRule.parent = newRule, newRule); });
    };
});
var Constant;
Constant = (function (str) {
    return Rule.new("Constant(\"".concat(str, "\")"), function (text, state, $) { return ((text.substr(0, str.length) === str) ? [text.substr(str.length), state, $] : null); });
});
var Rename;
Rename = (function (id) {
    return function (rule) {
        return core_1.$.applyL(Rule.new(id, function (bytes, state, $) { return (rule(bytes, state, $)); }))(function (newRule) { return (rule.parent = newRule, newRule); });
    };
});
var Map;
Map = (function (rule, f) {
    return core_1.$.applyL(newRule("Map(".concat(rule.id, ")"), function (text, state, $) {
        var r0 = rule(text, state, $);
        if (r0) {
            var r1 = f.apply(void 0, r0);
            return r1;
        }
        return null;
    }))(function (newRule) { return (rule.parent = newRule, newRule); });
});
var Repeat_n;
Repeat_n = (function (n) {
    return function (rule) {
        return core_1.$.applyL((0, Y_1.Y_)(function (Repeat, i) { return (i + 1 < n ?
            All(rule, Repeat) :
            rule); }))(core_1.$.applyR(function (_) { return Rename("Repeat_n(".concat(n, ")(").concat(rule.id, ")"))(_); }))(function (newRule) { return (rule.parent = newRule, newRule); });
    };
});
var Repeat = Repeat_n;
var Repeat_n0_n1;
Repeat_n0_n1 = (function (n0, n1) {
    return function (rule) {
        return core_1.$.applyL((0, Y_1.Y_)(function (Repeat, i) { return ((i + 1 < n0) ?
            All(rule, Repeat) :
            (i + 1 < n1) ?
                Any(All(rule, Repeat), rule) :
                rule); }))(core_1.$.applyR(function (_) { return Rename("Repeat_n0_n1(".concat(n0, ",").concat(n1, ")(").concat(rule.id, ")"))(_); }))(function (newRule) { return (rule.parent = newRule, newRule); });
    };
});
var Placeholder_0;
Placeholder_0 = (function () {
    return Rule.new('Placeholder(0)', function () {
        var args = [];
        for (var _i = 0; _i < arguments.length; _i++) {
            args[_i] = arguments[_i];
        }
        return args;
    });
});
var Placeholder_1;
Placeholder_1 = (function () {
    return Rule.new('Placeholder(1)', function (text, state, $) { return [text.substring(1), state, $]; });
});
var Placeholder_n;
Placeholder_n = (function (n) {
    return core_1.$.applyL(Repeat_n(n)(Placeholder_1()))(function (_) { return Rename("Placeholder(".concat(n, ")"))(_); });
});
var Placeholder = Placeholder_n;
var parse;
parse = (function (grammar, text, state) {
    var r = grammar(text, state, { ignoreRules: [] });
    if (r) {
        return r[1];
    }
    var showErrorStack = function () {
        if (errorStack) {
            var rules = errorStack[0], args = errorStack.slice(1);
            console.error(JSON.stringify(__spreadArray([rules.map(function (rule) { return rule.id; })], args, true), null, 2));
        }
    };
    showErrorStack();
    errorStack = null;
    throw new Error('The text cannot be parsed.');
});
var Rule = {
    new: newRule,
    parse: parse,
    Char: Char,
    NotChar: NotChar,
    EOF: EOF,
    Terminator: Terminator,
    Optional: Optional,
    Any: Any,
    All: All,
    Capture: Capture,
    Before: Before,
    After: After,
    Plus: Plus,
    Star: Star,
    Ignore: Ignore,
    GlobalIgnore: GlobalIgnore,
    Constant: Constant,
    Rename: Rename,
    Map: Map,
    Repeat: Repeat,
    Repeat_n: Repeat_n,
    Repeat_n0_n1: Repeat_n0_n1,
    Placeholder: Placeholder,
    Placeholder_0: Placeholder_0,
    Placeholder_1: Placeholder_1,
    Placeholder_n: Placeholder_n,
};
exports.Rule = Rule;
exports.default = Rule;
