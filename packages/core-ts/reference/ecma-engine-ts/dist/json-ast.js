"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parse = void 0;
var Y_1 = require("./Y");
var lib_1 = require("lib");
var parse;
exports.parse = parse;
exports.parse = parse = (0, Y_1.Y)(function (parse) { return function (ast) {
    var json;
    (0, lib_1.$ifHasValues)(ast)('type', 'BooleanLiteral', 'NullLiteral', 'StringLiteral', 'NumericLiteral')(function (literal) {
        json = literal.value;
    }, function (ast) { return ((0, lib_1.$ifHasValue)(ast)('type', 'ArrayLiteral')(function (arrayLiteral) {
        var array = [];
        arrayLiteral.values.forEach(function (value) {
            array.push(parse(value));
        });
        json = array;
    }, function (objectLiteral) {
        var obj = {};
        objectLiteral.properties.forEach(function (property) {
            (0, lib_1.$ifHasValue)(property.key)('type', 'Identifier')(function (identifier) {
                obj[identifier.name.value] = parse(property.value);
            }, function (key) { return ((0, lib_1.$ifHasValue)(key)('type', 'NumericLiteral')(function (numericLiteral) {
                obj["" + numericLiteral.value] = parse(property.value);
            }, function (stringLiteral) {
                obj[stringLiteral.value] = parse(property.value);
            })); });
        });
        json = obj;
    })); });
    return json;
}; });
