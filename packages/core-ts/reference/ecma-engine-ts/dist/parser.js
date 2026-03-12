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
exports.parse = exports.Rule = void 0;
var lib_1 = require("lib");
var Y_1 = require("./Y");
var errorStack = null;
var newRule;
newRule = (function (id, f) {
    return lib_1.TP.Object.assign((0, lib_1.$applyL)((function (text, state, $) { return ($.ignoreRules.length == 0 ?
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
        })()); }))(function (rule) { return (function (text, state, $) {
        var r = rule(text, state, $);
        if (r) {
            return r;
        }
        if (!errorStack || text.length < errorStack[0].length) {
            errorStack = [text, state, $];
        }
        return r;
    }); }), (0, lib_1.$create)({
        id: id,
    }));
});
var Char;
Char = (function (alphabet) {
    return newRule('Char', function (text, state, $) { return ((text.length > 0 && alphabet.indexOf(text.charAt(0)) > -1) ? [text.substr(1), state, $] : null); });
});
var NotChar;
NotChar = (function (alphabet) {
    return newRule('NotChar', function (text, state, $) { return ((text.length > 0 && alphabet.indexOf(text.charAt(0)) == -1) ? [text.substr(1), state, $] : null); });
});
var EOF;
EOF = (function () {
    return newRule('EOF', function (text, state, $) { return (text === "" ? [text, state, $] : null); });
});
var Terminator;
Terminator = (function () {
    return newRule('Terminator', function (text, state, $) { return (['', state, $]); });
});
var Optional;
Optional = (function (rule) {
    return newRule('Optional', function (text, state, $) { return (rule(text, state, $) || [text, state, $]); });
});
function Any() {
    var rules = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        rules[_i] = arguments[_i];
    }
    return newRule('Any', function (text, state, $) {
        var r = null;
        for (var i = 0, n = rules.length; i ^ n; i++) {
            var rule = rules[i];
            r = rule(text, state, $);
            if (r)
                return r;
        }
        return r;
    });
}
function All() {
    var rules = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        rules[_i] = arguments[_i];
    }
    return newRule('All', function (text, state, $) {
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
    });
}
var Capture;
Capture = (function (rule, hook) {
    return newRule('Capture', function (text, state, $) {
        var r = rule(text, state, $);
        if (r) {
            var t = r[0], s = r[1];
            return [t, hook(text.substr(0, text.length - t.length), s), $];
        }
        return r;
    });
});
var Before;
Before = (function (rule, hook) {
    return newRule('Before', function (text, state, $) { return (rule(text, hook(state), $)); });
});
var After;
After = (function (rule, hook) {
    return newRule('After', function (text, state, $) {
        var r = rule(text, state, $);
        if (r) {
            return [r[0], hook(state, r[1]), $];
        }
        return r;
    });
});
var Plus;
Plus = (function (rule) {
    return (0, Y_1.Y)(function (Plus) { return (Any(All(rule, Plus), rule)); });
});
var Star;
Star = function (rule) { return Plus(Optional(rule)); };
var Ignore;
Ignore = (function (ignoreRule) {
    return function (rule) {
        return (0, Y_1.Y)(function (Ignore) { return (Any(All(ignoreRule, Ignore), rule)); });
    };
});
var GlobalIgnore;
GlobalIgnore = (function (ignoreRule) {
    return function (rule) {
        return newRule(rule.id, function (text, state, $) { return (rule(text, state, __assign(__assign({}, $), { ignoreRules: $.ignoreRules.concat([ignoreRule]) }))); });
    };
});
var Constant;
Constant = (function (str) {
    return newRule('Constant', function (text, state, $) { return ((text.substr(0, str.length) === str) ? [text.substr(str.length), state, $] : null); });
});
var parse;
exports.parse = parse;
exports.parse = parse = (function (grammar, text, state) {
    var r = grammar(text, state, { ignoreRules: [] });
    if (r) {
        return r[1];
    }
    console.error(errorStack);
    errorStack = null;
    throw new Error('The text cannot be parsed.');
});
var Rule = {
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
};
exports.Rule = Rule;
