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
exports.Grammar = void 0;
var parser_1 = require("./parser");
var lib_1 = require("lib");
var DummyTag = /^dummytag\b/;
var Whitespace = /^\s+/;
var IgnoreAll = function (IgnoreRule) { return function (Rule) { return (0, parser_1.Ignore)(IgnoreRule, Rule); }; };
var StringToken = (0, parser_1.Any)(/^('[^'\\]*(?:\\.[^'\\]*)*')/, // single-quoted
/^("[^"\\]*(?:\\.[^"\\]*)*")/);
var NumericToken = (0, parser_1.Any)(/^((?:[0-9]+\.?[0-9]*|\.[0-9]+)(?:[eE][-+]?[0-9]+)?)\b/, // decimal
/^(0[xX][0-9a-fA-F]+)\b/ // hex
);
var NullToken = /^(null)\b/;
var BooleanToken = /^(true|false)\b/;
var IdentifierToken = /^([a-zA-Z_$][a-zA-Z0-9_$]*)/;
var Expression;
Expression = function ($) { return Grammar($); };
var Identifier = (0, parser_1.Node)(IdentifierToken, function (_a) {
    var name = _a[0];
    return ({ type: 'Identifier', name: name });
});
var StringLiteral = (0, parser_1.Node)(StringToken, function (_a) {
    var raw = _a[0];
    return ({ type: 'Literal', value: eval(raw), raw: raw });
});
var NumericLiteral = (0, parser_1.Node)(NumericToken, function (_a) {
    var raw = _a[0];
    return ({ type: 'Literal', value: +raw, raw: raw });
});
var NullLiteral = (0, parser_1.Node)(NullToken, function (_a) {
    var raw = _a[0];
    return ({ type: 'Literal', value: null, raw: raw });
});
var BooleanLiteral = (0, parser_1.Node)(BooleanToken, function (_a) {
    var raw = _a[0];
    return ({ type: 'Literal', value: raw === 'true', raw: raw });
});
var Literal = (0, parser_1.Any)(StringLiteral, NumericLiteral, NullLiteral, BooleanLiteral);
var EmptyElement = (0, parser_1.Node)(',', function () { return ({ type: 'EmptyElement', empty: true }); });
var Elision = (0, parser_1.All)(',', (0, parser_1.Star)(EmptyElement));
var SpreadElement = (0, parser_1.Node)((0, parser_1.All)('...', Expression), function (_a) {
    var spread = _a[0];
    return ({ type: 'SpreadElement', spread: spread });
});
var Element = (0, parser_1.Any)(SpreadElement, Expression);
var ElementList = (0, parser_1.All)((0, parser_1.Star)(EmptyElement), Element, (0, parser_1.Star)((0, parser_1.All)(Elision, Element)));
var ArrayLiteral = (0, parser_1.Node)((0, parser_1.All)('[', (0, parser_1.Any)((0, parser_1.All)((0, parser_1.Star)(EmptyElement), ']'), (0, parser_1.All)(ElementList, (0, parser_1.Optional)(Elision), ']'))), function (elements) { return ({ type: 'ArrayLiteral', elements: elements }); });
var CompoundExpression = (0, parser_1.Node)((0, parser_1.All)(Expression, (0, parser_1.Star)((0, parser_1.All)(',', Expression))), function (leafs) { return ({ type: 'CompoundExpression', leafs: leafs }); });
var ShortNotation = (0, parser_1.Node)(Identifier, function (_a) {
    var expr = _a[0];
    return (__assign(__assign({}, expr), { shortNotation: true }));
});
var ComputedPropertyName = (0, parser_1.Node)((0, parser_1.All)('[', CompoundExpression, ']'), function (_a) {
    var computed = _a[0];
    return ({ type: 'ComputedPropertyName', computed: computed });
});
var PropertyName = (0, parser_1.Any)(Identifier, StringLiteral, NumericLiteral, ComputedPropertyName);
var PropertyDefinition = (0, parser_1.Node)((0, parser_1.Any)((0, parser_1.All)(PropertyName, ':', Expression), ShortNotation, SpreadElement), function (_a) {
    var semantic0 = _a[0], semantic1 = _a[1];
    return ((0, lib_1.$inferHasValue)(semantic0)('type', 'SpreadElement')(function (semantic0) { return semantic0; }, function (semantic0) { return (0, lib_1.$inferHasValue)(semantic0)('type', 'Identifier')(function (semantic0) { return (0, lib_1.$inferHasKey)(semantic0)('shortNotation')(function (semantic0) { return ({
        type: 'PropertyDefinition',
        shortNotation: lib_1.TP.Bool(true),
        name: semantic0.name,
        value: semantic0
    }); }, function (semantic0) { return ({
        type: 'PropertyDefinition',
        shortNotation: lib_1.TP.Bool(false),
        name: semantic0,
        value: semantic1
    }); }); }, function (semantic0) { return ({
        type: 'PropertyDefinition',
        shortNotation: lib_1.TP.Bool(false),
        name: semantic0,
        value: semantic1
    }); }); }));
});
var PropertyDefinitions = (0, parser_1.All)(PropertyDefinition, (0, parser_1.Star)((0, parser_1.All)(',', PropertyDefinition)));
var PropertyDefinitionList = (0, parser_1.Optional)((0, parser_1.All)(PropertyDefinitions, (0, parser_1.Optional)(',')));
var ObjectLiteral = (0, parser_1.Node)((0, parser_1.All)('{', PropertyDefinitionList, '}'), function (properties) { return ({ type: 'ObjectLiteral', properties: properties }); });
var Grammar = (0, parser_1.Any)(Literal, ArrayLiteral, ObjectLiteral);
exports.Grammar = Grammar;
exports.Grammar = Grammar = IgnoreAll((0, parser_1.Any)(Whitespace, DummyTag))(Grammar);
exports.default = Grammar;
