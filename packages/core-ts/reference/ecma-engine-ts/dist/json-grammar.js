"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JSON = void 0;
var parser_1 = require("./parser");
var Y_1 = require("./Y");
var lib_1 = require("lib");
var Char = parser_1.Rule.Char, NotChar = parser_1.Rule.NotChar, EOF = parser_1.Rule.EOF, Terminator = parser_1.Rule.Terminator, Optional = parser_1.Rule.Optional, Any = parser_1.Rule.Any, All = parser_1.Rule.All, Capture = parser_1.Rule.Capture, Before = parser_1.Rule.Before, After = parser_1.Rule.After, Plus = parser_1.Rule.Plus, Star = parser_1.Rule.Star, Ignore = parser_1.Rule.Ignore, GlobalIgnore = parser_1.Rule.GlobalIgnore, Constant = parser_1.Rule.Constant;
var JSON;
exports.JSON = JSON;
exports.JSON = JSON = (function () {
    return (0, Y_1.Y)(function (JSON) {
        var LineSpace = function () { return Plus(Char(" \t")); };
        var Space = function () { return Plus(Char(" \t\n\r")); };
        var keywordMap = { 'true': true, 'false': false, 'null': null };
        var Keyword = function () { return (Capture(Any(Constant("true"), Constant("false"), Constant("null")), function (text, state) {
            if (lib_1.TP.Object.ownKey(keywordMap, text)) {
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
                Tuple = function () { return (Before(All(After(Any(StringLiteral(), NumericLiteral(), Identifier()), function (tuple, key) { return (tuple[0] = key, tuple); }), Char(':'), After(JSON, function (tuple, value) { return (tuple[1] = value, tuple); })), function () { return [(0, lib_1.$placeholder)(), (0, lib_1.$placeholder)()]; })); };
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
                    var Item = After(JSON, function (array, value) { return array.concat([value]); });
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
