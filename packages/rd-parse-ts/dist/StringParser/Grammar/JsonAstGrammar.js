"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.JsonAst = exports.Ast = void 0;
var Rule_1 = __importDefault(require("lib/StringParser/Rule"));
var Y_1 = require("lib/Y");
var Ast_1 = __importDefault(require("lib/Ast"));
var core_1 = require("@packages/core");
exports.Ast = Ast_1.default.Json;
var Char = Rule_1.default.Char, NotChar = Rule_1.default.NotChar, EOF = Rule_1.default.EOF, Terminator = Rule_1.default.Terminator, Optional = Rule_1.default.Optional, Any = Rule_1.default.Any, All = Rule_1.default.All, Capture = Rule_1.default.Capture, Before = Rule_1.default.Before, After = Rule_1.default.After, Plus = Rule_1.default.Plus, Star = Rule_1.default.Star, Ignore = Rule_1.default.Ignore, GlobalIgnore = Rule_1.default.GlobalIgnore, Constant = Rule_1.default.Constant;
var Json;
exports.JsonAst = Json;
exports.JsonAst = Json = (function () {
    return (0, Y_1.Y)(function (Json) {
        var LineSpace = function () { return Plus(Char(" \t")); };
        var Space = function () { return Plus(Char(" \t\n\r")); };
        var keywordMap = { 'true': true, 'false': false, 'null': null };
        var Keyword;
        Keyword = function () { return (Capture(Any(Constant("true"), Constant("false"), Constant("null")), function (text, state) {
            if (core_1.$.T.Object.hasKey(keywordMap, text)) {
                if (text === 'null') {
                    return exports.Ast.NullLiteral(keywordMap[text]);
                }
                else {
                    return exports.Ast.BooleanLiteral(keywordMap[text]);
                }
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
                        var AnyChar = (Capture(NotChar(quote + "\\"), function (text, state) { return exports.Ast.StringLiteral(state.value + text); }));
                        var ControlChar = (All(Char("\\"), Capture(NotChar(''), function (text, state) { return exports.Ast.StringLiteral(state.value + (controlCharMap[text] || text)); })));
                        var AllChar = Any(AnyChar, ControlChar);
                        return Any(All(AllChar, Content), AllChar);
                    });
                });
                var SingleQuotedString = (Before(All(Char("'"), Optional(Content("'")), Char("'")), function () { return exports.Ast.StringLiteral(''); }));
                var DoubleQuotedString = (Before(All(Char('"'), Optional(Content('"')), Char('"')), function () { return exports.Ast.StringLiteral(''); }));
                StringLiteral = Any(SingleQuotedString, DoubleQuotedString);
                return StringLiteral;
            });
        });
        var Identifier;
        Identifier = (function () {
            return (0, Y_1.Y)(function (Identifier) {
                var Content;
                Content = (0, Y_1.Y)(function (Content) {
                    var AnyChar = (Capture(NotChar(": \"'"), function (text, state) { return exports.Ast.Identifier(exports.Ast.StringLiteral(state.name.value + text)); }));
                    return Any(All(AnyChar, Content), AnyChar);
                });
                Identifier = Before(Content, function () { return exports.Ast.Identifier(exports.Ast.StringLiteral('')); });
                return Identifier;
            });
        });
        var ObjectLiteral;
        ObjectLiteral = (function () {
            return (0, Y_1.Y)(function (ObjectLiteral) {
                var Property;
                Property = function () { return (Before(All(After(Any(StringLiteral(), NumericLiteral(), Identifier()), function (prop, key) { return (prop.key = key, prop); }), Char(':'), After(Json, function (prop, value) { return (prop.value = value, prop); })), function () { return exports.Ast.Property(core_1.$.placeholder(), core_1.$.placeholder()); })); };
                var Properties;
                Properties = (0, Y_1.Y)(function (Properties) {
                    var Seq = (After(Property(), function (obj, _a) {
                        var key = _a.key, value = _a.value;
                        return (obj.properties.push(exports.Ast.Property(key, value)), obj);
                    }));
                    return Any(All(Seq, Char(','), Properties), Seq);
                });
                ObjectLiteral = (Before(All(Char('{'), Optional(Properties), Char('}')), function () { return exports.Ast.ObjectLiteral([]); }));
                return ObjectLiteral;
            });
        });
        var ArrayLiteral;
        ArrayLiteral = (function () {
            return (0, Y_1.Y)(function (ArrayLiteral) {
                var Seq;
                Seq = (0, Y_1.Y)(function (Seq) {
                    var Item = After(Json, function (array, value) { return exports.Ast.ArrayLiteral(array.values.concat([value])); });
                    var Ret = Any(All(Item, Char(','), Seq), Item);
                    return Ret;
                });
                ArrayLiteral = (Before(All(Char('['), Optional(Seq), Optional(Char(',')), Char(']')), function () { return exports.Ast.ArrayLiteral([]); }));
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
                NumericLiteral = (Capture(All(Optional(Sign()), Unsigned()), function (text, state) { return exports.Ast.NumericLiteral(eval("(" + text + ")")); }));
                return NumericLiteral;
            });
        });
        var Grammar = (GlobalIgnore(Space())(Any(BooleanLiteralUnionNullLiteral(), StringLiteral(), NumericLiteral(), ArrayLiteral(), ObjectLiteral())));
        return Grammar;
    });
});
exports.default = Json;
