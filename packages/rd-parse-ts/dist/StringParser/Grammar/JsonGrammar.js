"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Json = void 0;
var Rule_1 = __importDefault(require("lib/StringParser/Rule"));
var Y_1 = require("lib/Y");
var core_1 = require("@packages/core");
var Char = Rule_1.default.Char, NotChar = Rule_1.default.NotChar, EOF = Rule_1.default.EOF, Terminator = Rule_1.default.Terminator, Optional = Rule_1.default.Optional, Any = Rule_1.default.Any, All = Rule_1.default.All, Capture = Rule_1.default.Capture, Before = Rule_1.default.Before, After = Rule_1.default.After, Plus = Rule_1.default.Plus, Star = Rule_1.default.Star, Ignore = Rule_1.default.Ignore, GlobalIgnore = Rule_1.default.GlobalIgnore, Constant = Rule_1.default.Constant;
var Json;
exports.Json = Json;
exports.Json = Json = (function () {
    return (0, Y_1.Y)(function (Json) {
        var LineSpace = function () { return Plus(Char(" \t")); };
        var Space = function () { return Plus(Char(" \t\n\r")); };
        var keywordMap = { 'true': true, 'false': false, 'null': null };
        var Keyword = function () { return (Capture(Any(Constant("true"), Constant("false"), Constant("null")), function (text, state) {
            if (core_1.$.T.Object.hasKey(keywordMap, text)) {
                return keywordMap[text];
            }
            throw new Error();
        })); };
        var BooleanLiteralUnionNullLiteral = Keyword;
        var StringLiteral;
        StringLiteral = (function () {
            return (0, Y_1.Y)(function (StringLiteral) {
                var controlCharMap = {
                    "b": "\b",
                    "f": "\f",
                    "n": "\n",
                    "r": "\r",
                    "t": "\t"
                };
                var Content;
                Content = (function (quote) {
                    return (0, Y_1.Y)(function (Content) {
                        var AnyChar = (Capture(NotChar(quote + "\\"), function (text, state) { return state + text; }));
                        var ControlChar = (All(Char("\\"), Capture(NotChar(''), function (text, state) { return state + (controlCharMap[text] || text); })));
                        var AllChar = Any(AnyChar, ControlChar);
                        return Any(All(AllChar, Content), AllChar);
                    });
                });
                var SingleQuotedString = (Before(All(Char("'"), Optional(Content("'")), Char("'")), function () { return ''; }));
                var DoubleQuotedString = (Before(All(Char('"'), Optional(Content('"')), Char('"')), function () { return ''; }));
                StringLiteral = Any(SingleQuotedString, DoubleQuotedString);
                return StringLiteral;
            });
        });
        var Identifier;
        Identifier = (function () {
            return (0, Y_1.Y)(function (Identifier) {
                var Content;
                Content = (0, Y_1.Y)(function (Content) {
                    var AnyChar = (Capture(NotChar(": \"'"), function (text, state) { return text + state; }));
                    return Any(All(AnyChar, Content), AnyChar);
                });
                Identifier = Before(Content, function () { return ''; });
                return Identifier;
            });
        });
        var ObjectLiteral;
        ObjectLiteral = (function () {
            return (0, Y_1.Y)(function (ObjectLiteral) {
                var Tuple;
                Tuple = function () { return (Before(All(After(Any(StringLiteral(), NumericLiteral(), Identifier()), function (tuple, key) { return (tuple[0] = key, tuple); }), Char(':'), After(Json, function (tuple, value) { return (tuple[1] = value, tuple); })), function () { return [core_1.$.placeholder(), core_1.$.placeholder()]; })); };
                var Tuples;
                Tuples = (0, Y_1.Y)(function (Tuples) {
                    var Seq = (After(Tuple(), function (obj, _a) {
                        var key = _a[0], value = _a[1];
                        return (obj[key] = value, obj);
                    }));
                    return Any(All(Seq, Char(','), Tuples), Seq);
                });
                ObjectLiteral = (Before(All(Char('{'), Optional(Tuples), Char('}')), function () { return ({}); }));
                return ObjectLiteral;
            });
        });
        var ArrayLiteral;
        ArrayLiteral = (function () {
            return (0, Y_1.Y)(function (ArrayLiteral) {
                var Seq;
                Seq = (0, Y_1.Y)(function (Seq) {
                    var Item = After(Json, function (array, value) { return array.concat([value]); });
                    var Ret = Any(All(Item, Char(','), Seq), Item);
                    return Ret;
                });
                ArrayLiteral = (Before(All(Char('['), Optional(Seq), Optional(Char(',')), Char(']')), function () { return []; }));
                return ArrayLiteral;
            });
        });
        var NumericLiteral;
        NumericLiteral = (function () {
            return (0, Y_1.Y)(function (NumericLiteral) {
                var Zero = function () { return Char("0"); };
                var Digit19 = function () { return Char("123456789"); };
                var Digit = function () { return Char("1234567890"); };
                var Sign = function () { return Char("+-"); };
                var Exp = function () { return Char("eE"); };
                var Digits;
                Digits = (function () {
                    return (0, Y_1.Y)(function (Digits) { return (Any(All(Digit(), Digits), Digit())); });
                });
                var Integer;
                Integer = function () { return Any(Zero(), All(Digit19(), Optional(Digits()))); };
                var Exponent;
                Exponent = function () { return All(Exp(), Optional(Sign()), Digits()); };
                var Floating;
                Floating = function () { return All(Char("."), Digits(), Optional(Exponent())); };
                var Unsigned;
                Unsigned = function () { return All(Integer(), Optional(Floating())); };
                NumericLiteral = (Capture(All(Optional(Sign()), Unsigned()), function (text, state) { return eval("(" + text + ")"); }));
                return NumericLiteral;
            });
        });
        var Grammar = (GlobalIgnore(Space())(Any(BooleanLiteralUnionNullLiteral(), StringLiteral(), NumericLiteral(), ArrayLiteral(), ObjectLiteral())));
        return Grammar;
    });
});
exports.default = Json;
