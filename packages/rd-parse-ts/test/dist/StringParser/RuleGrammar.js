"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var core_1 = require("@packages/core");
var Rule_1 = require("lib/StringParser/Rule");
var Char = Rule_1.Rule.Char, NotChar = Rule_1.Rule.NotChar, EOF = Rule_1.Rule.EOF, Terminator = Rule_1.Rule.Terminator, Optional = Rule_1.Rule.Optional, Any = Rule_1.Rule.Any, All = Rule_1.Rule.All, Capture = Rule_1.Rule.Capture, Before = Rule_1.Rule.Before, After = Rule_1.Rule.After, Plus = Rule_1.Rule.Plus, Star = Rule_1.Rule.Star, Ignore = Rule_1.Rule.Ignore, GlobalIgnore = Rule_1.Rule.GlobalIgnore, Constant = Rule_1.Rule.Constant, Rename = Rule_1.Rule.Rename, Map = Rule_1.Rule.Map, Repeat = Rule_1.Rule.Repeat, Repeat_n = Rule_1.Rule.Repeat_n, Repeat_n0_n1 = Rule_1.Rule.Repeat_n0_n1, Placeholder = Rule_1.Rule.Placeholder, Placeholder_0 = Rule_1.Rule.Placeholder_0;
var BaseRule = function (name) {
    var args = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        args[_i - 1] = arguments[_i];
    }
    return ({
        name: name,
        args: args,
        parent: null,
        children: [],
    });
};
var Space = function () { return (core_1.$.applyL(Plus(Char(" \t\n\r")))(function (_) { return Rename('Space')(_); })); };
var CharRule;
CharRule = (function () {
    return All(
    //Constant<T0>(`Char(\"`),
    Capture(Plus(NotChar("\"")), function (t) { return BaseRule('Char', t); }), Constant("\")"));
});
var UnionRule;
UnionRule = function () { return Any(CharRule()); };
var str = "(\nChar(\"yo \n man\")\n)";
var ast = (Rule_1.Rule.parse(GlobalIgnore(Any(Space()))(All(Constant('('), UnionRule(), Constant(')'))), str, null));
console.log(JSON.stringify({ ast: ast }, null, 2));
