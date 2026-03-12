"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Property = exports.Identifier = exports.ObjectLiteral = exports.ArrayLiteral = exports.NullLiteral = exports.BooleanLiteral = exports.NumericLiteral = exports.StringLiteral = exports.Json = void 0;
var Y_1 = require("lib/Y");
var core_1 = require("@packages/core");
var StringLiteral = function (value) { return ({
    type: 'StringLiteral',
    value: value,
}); };
exports.StringLiteral = StringLiteral;
var NumericLiteral = function (value) { return ({
    type: 'NumericLiteral',
    value: value,
}); };
exports.NumericLiteral = NumericLiteral;
var BooleanLiteral = function (value) { return ({
    type: 'BooleanLiteral',
    value: value,
}); };
exports.BooleanLiteral = BooleanLiteral;
var NullLiteral = function (value) { return ({
    type: 'NullLiteral',
    value: value,
}); };
exports.NullLiteral = NullLiteral;
var ArrayLiteral = function (values) { return ({
    type: 'ArrayLiteral',
    values: values,
}); };
exports.ArrayLiteral = ArrayLiteral;
var ObjectLiteral = function (properties) { return ({
    type: 'ObjectLiteral',
    properties: properties,
}); };
exports.ObjectLiteral = ObjectLiteral;
var Identifier = function (name) { return ({
    type: 'Identifier',
    name: name,
}); };
exports.Identifier = Identifier;
var Property = function (key, value) { return ({
    type: 'Property',
    key: key,
    value: value,
}); };
exports.Property = Property;
var parse;
parse = (0, Y_1.Y)(function (parse) { return function (ast) {
    var json;
    core_1.$.ifHasValues(ast)('type', 'BooleanLiteral', 'NullLiteral', 'StringLiteral', 'NumericLiteral')(function (literal) {
        json = literal.value;
    }, function (ast) { return (core_1.$.ifHasValue(ast)('type', 'ArrayLiteral')(function (arrayLiteral) {
        var array = [];
        arrayLiteral.values.forEach(function (value) {
            array.push(parse(value));
        });
        json = array;
    }, function (objectLiteral) {
        var obj = {};
        objectLiteral.properties.forEach(function (property) {
            core_1.$.ifHasValue(property.key)('type', 'Identifier')(function (identifier) {
                obj[identifier.name.value] = parse(property.value);
            }, function (key) { return (core_1.$.ifHasValue(key)('type', 'NumericLiteral')(function (numericLiteral) {
                obj["".concat(numericLiteral.value)] = parse(property.value);
            }, function (stringLiteral) {
                obj[stringLiteral.value] = parse(property.value);
            })); });
        });
        json = obj;
    })); });
    return json;
}; });
var Json = { parse: parse };
exports.Json = Json;
