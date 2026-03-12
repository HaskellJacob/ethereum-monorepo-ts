"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Json = void 0;
var core_1 = require("@packages/core");
var Rule_1 = require("../Rule");
var alias = Rule_1.Rule.alias, Y = Rule_1.Rule.Y, Char = Rule_1.Rule.Char, NotChar = Rule_1.Rule.NotChar, EOF = Rule_1.Rule.EOF, Terminator = Rule_1.Rule.Terminator, Optional = Rule_1.Rule.Optional, Any = Rule_1.Rule.Any, All = Rule_1.Rule.All, Capture = Rule_1.Rule.Capture, Before = Rule_1.Rule.Before, After = Rule_1.Rule.After, Plus = Rule_1.Rule.Plus, Star = Rule_1.Rule.Star, Ignore = Rule_1.Rule.Ignore, GlobalIgnore = Rule_1.Rule.GlobalIgnore, Constant = Rule_1.Rule.Constant, Placeholder_1 = Rule_1.Rule.Placeholder_1, Rename = Rule_1.Rule.Rename, Define = Rule_1.Rule.Define, Node = Rule_1.Rule.Node, Alias = Rule_1.Rule.Alias;
var LineSpace = function () {
    return core_1.$.applyL(Plus(Char(" \t")()))(function (LineSpace) { return Rename(alias('LineSpace'))(LineSpace); });
};
var Space = function () {
    return core_1.$.applyL(Plus(Char(" \t\n\r")()))(function (Space) { return Rename(alias('Space'))(Space); });
};
var Json = Y(function (Json) {
    var Keyword = (function () {
        var keywordMap = { 'true': true, 'false': false, 'null': null };
        return 0 || (function () {
            return core_1.$.applyL(Any(Constant("true")(), Constant("false")(), Constant("null")()))(core_1.$.applyR(function (Keyword) { return (Capture(Keyword, function (text, state) {
                if (core_1.$.T.Object.hasKey(keywordMap, text)) {
                    return keywordMap[text];
                }
                throw new Error();
            })); }))(function (Keyword) { return Rename(alias('Keyword'))(Keyword); });
        });
    })();
    var BooleanLiteralUnionNullLiteral = Keyword;
    var StringLiteral = function () {
        return Rename(alias('StringLiteral'))(Y(function (StringLiteral) {
            var controlCharMap = {
                "b": "\b",
                "f": "\f",
                "n": "\n",
                "r": "\r",
                "t": "\t"
            };
            var Content = function (quote) {
                return Rename(alias('StringContent'))(Y(function (Content) {
                    var AnyChar = Capture(NotChar(quote + "\\")(), function (text, state) { return state + text; });
                    AnyChar = Rename(alias('AnyChar'))(AnyChar);
                    var ControlChar = All(Char("\\")(), Capture(NotChar('')(), function (text, state) { return state + (controlCharMap[text] || text); }));
                    ControlChar = Rename(alias('ControlChar'))(ControlChar);
                    var AllChar = Any(AnyChar, ControlChar);
                    return 0 ||
                        Any(All(AllChar, Content), AllChar);
                }));
            };
            var SingleQuotedString = function () {
                return core_1.$.applyL(Before(All(Char("'")(), Optional(Content("'")), Char("'")()), function () { return ''; }))(function (SingleQuotedString) { return Rename(alias('SingleQuotedString'))(SingleQuotedString); });
            };
            var DoubleQuotedString = function () {
                return core_1.$.applyL(Before(All(Char('"')(), Optional(Content('"')), Char('"')()), function () { return ''; }))(function (DoubleQuotedString) { return Rename(alias('DoubleQuotedString'))(DoubleQuotedString); });
            };
            return 0 ||
                Any(SingleQuotedString(), DoubleQuotedString());
        }));
    };
    var Identifier = function () {
        return Rename(alias('Identifier'))(Y(function (Identifier) {
            var Content = Rename(alias('IdentifierContent'))(Y(function (Content) {
                var AnyChar = (Capture(NotChar(": \"'")(), function (text, state) { return text + state; }));
                return Any(All(AnyChar, Content), AnyChar);
            }));
            return 0 ||
                Before(Content, function () { return ''; });
        }));
    };
    var NumericLiteral = function () {
        return Rename(alias('NumericLiteral'))(Y(function (NumericLiteral) {
            var Zero = Char("0");
            var Digit19 = Char("123456789");
            var Digit = Char("1234567890");
            var Sign = Char("+-");
            var Exp = Char("eE");
            var Digits = function () {
                return Y(function (Digits) { return (Any(All(Digit(), Digits), Digit())); });
            };
            var Integer = function () { return Any(Zero(), All(Digit19(), Optional(Digits()))); };
            var Exponent = function () { return All(Exp(), Optional(Sign()), Digits()); };
            var Floating = function () { return All(Char(".")(), Digits(), Optional(Exponent())); };
            var Unsigned = function () { return All(Integer(), Optional(Floating())); };
            return 0 ||
                Capture(All(Optional(Sign()), Unsigned()), function (text, state) { return eval("(" + text + ")"); });
        }));
    };
    var ObjectLiteral = function () {
        return Rename(alias('ObjectLiteral'))(Y(function (ObjectLiteral) {
            var Tuple = function () {
                return Rename(alias('Tuple'))(Before(All(After(Any(StringLiteral(), NumericLiteral(), Identifier()), function (tuple, key) { return (tuple[0] = key, tuple); }), Char(':')(), After(Json, function (tuple, value) { return (tuple[1] = value, tuple); })), function () { return [core_1.$.placeholder(), core_1.$.placeholder()]; }));
            };
            var Tuples = Rename(alias('Tuples'))(Y(function (Tuples) {
                var Seq = After(Tuple(), function (obj, _a) {
                    var key = _a[0], value = _a[1];
                    return (obj[key] = value, obj);
                });
                return Any(All(Seq, Char(',')(), Tuples), Seq);
            }));
            return 0 ||
                Before(All(Char('{')(), Optional(Tuples), Char('}')()), function () { return ({}); });
        }));
    };
    var ArrayLiteral = function () {
        return Rename(alias('ArrayLiteral'))(Y(function (ArrayLiteral) {
            var Seq = Rename(alias('ArrayLiteralElementList'))(Y(function (Seq) {
                var Item = After(Json, function (array, value) { return array.concat([value]); });
                return 0 ||
                    Any(All(Item, Char(',')(), Seq), Item);
            }));
            return 0 ||
                Before(All(Char('[')(), Optional(Seq), Optional(Char(',')()), Char(']')()), function () { return []; });
        }));
    };
    return 0 ||
        Any(BooleanLiteralUnionNullLiteral(), StringLiteral(), NumericLiteral(), ArrayLiteral(), ObjectLiteral());
});
exports.Json = Json;
exports.Json = Json = GlobalIgnore(Space())(Json);
exports.default = Json;
