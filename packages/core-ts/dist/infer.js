"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$ifHasType = exports.$ifHasValues = exports.$ifHasValue = exports.$ifHasKey = exports.$infer = exports.$inferHasType = exports.$inferHasValues = exports.$inferHasValue = exports.$inferHasKey = void 0;
var common_1 = require("lib/common");
//type InferredType = string | number | boolean | object | undefined | null;
var $inferHasKey;
exports.$inferHasKey = $inferHasKey = function (obj) { return function (key) { return function (onMatch, onNotMatch) { return (typeof obj[key] !== 'undefined' ?
    onMatch((0, common_1.$placeholder)(obj)) :
    onNotMatch((0, common_1.$placeholder)(obj))); }; }; };
var $inferHasValue;
exports.$inferHasValue = $inferHasValue = function (obj) { return function (key, value) { return function (onMatch, onNotMatch) { return (obj[key] === value ?
    onMatch((0, common_1.$placeholder)(obj)) :
    onNotMatch((0, common_1.$placeholder)(obj))); }; }; };
var $inferHasValues;
exports.$inferHasValues = $inferHasValues = function (obj) { return function (key) {
    var values = [];
    for (var _i = 1; _i < arguments.length; _i++) {
        values[_i - 1] = arguments[_i];
    }
    return function (onMatch, onNotMatch) { return (values.some(function (value) { return obj[key] === value; }) ?
        onMatch((0, common_1.$placeholder)(obj)) :
        onNotMatch((0, common_1.$placeholder)(obj))); };
}; };
var $inferHasType;
exports.$inferHasType = $inferHasType = function (obj) { return function (key, guard) { return function (onMatch, onNotMatch) { return (guard(obj[key]) ?
    onMatch((0, common_1.$placeholder)(obj)) :
    onNotMatch((0, common_1.$placeholder)(obj))); }; }; };
var $ifHasKey = $inferHasKey;
exports.$ifHasKey = $ifHasKey;
var $ifHasValue = $inferHasValue;
exports.$ifHasValue = $ifHasValue;
var $ifHasValues = $inferHasValues;
exports.$ifHasValues = $ifHasValues;
var $ifHasType = $inferHasType;
exports.$ifHasType = $ifHasType;
var $infer = $inferHasKey;
exports.$infer = $infer;
