"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Abi = void 0;
var Rule_1 = __importDefault(require("lib/StringParser/Rule"));
var Y_1 = require("lib/Y");
var Char = Rule_1.default.Char, NotChar = Rule_1.default.NotChar, EOF = Rule_1.default.EOF, Terminator = Rule_1.default.Terminator, Optional = Rule_1.default.Optional, Any = Rule_1.default.Any, All = Rule_1.default.All, Capture = Rule_1.default.Capture, Before = Rule_1.default.Before, After = Rule_1.default.After, Plus = Rule_1.default.Plus, Star = Rule_1.default.Star, Ignore = Rule_1.default.Ignore, GlobalIgnore = Rule_1.default.GlobalIgnore, Constant = Rule_1.default.Constant;
var Abi;
exports.Abi = Abi;
exports.Abi = Abi = (0, Y_1.Y)(function (Abi) {
    var Address;
    Address = function () {
        return Capture(Constant('address'), function (t) { return t; });
    };
    var Bytes;
    Bytes = function () {
        return Capture(Constant('bytes'), function (t) { return t; });
    };
    var String;
    String = function () {
        return Capture(Constant('string'), function (t) { return t; });
    };
    var Digit;
    Digit = function () {
        return Capture(Char('0123456789'), function (t) { return parseInt(t); });
    };
    var Digits;
    Digits = function () {
        return Before(Capture((0, Y_1.Y)(function (Digits) { return (Any(All(Digit(), Digits), Digit())); }), function (t) { return parseInt(t); }), function () { return 0; });
    };
    var Tuple;
    Tuple = function () { return (0, Y_1.Y)(function () {
        var Elem;
        Elem = After(Abi, function (tuple, abi) { return tuple.concat([abi]); });
        Elem = All(Elem, Optional(Constant(',')));
        var ElemList = Optional((0, Y_1.Y)(function (ElemList) { return (Any(All(Elem, ElemList), Elem)); }));
        ElemList = Star(Elem);
        return 0 ||
            Before(All(Constant('('), ElemList, Constant(')')), function () { return []; });
    }); };
    var Primitive = function () {
        return Any(Address(), Bytes(), String(), Tuple());
    };
    var DynamicArray;
    DynamicArray = function () { return (0, Y_1.Y)(function () { return (All(Primitive(), Capture(Plus(Constant('[]')), function (t, s) { return ['T[]', t.length >>> 1, s]; }))); }); };
    var StaticArray;
    StaticArray = function () { return (0, Y_1.Y)(function () {
        var Index;
        Index = function () { return All(Constant('['), Digits(), Constant(']')); };
        var CurrentIndex;
        CurrentIndex = After(Index(), function (indices, index) { return indices.concat([index]); });
        var Indices;
        Indices = function () { return (Before((0, Y_1.Y)(function (Indices) { return (Any(All(CurrentIndex, Indices), CurrentIndex)); }), function () { return []; })); };
        return 0 ||
            All(Primitive(), After(Indices(), function (s, indices) { return (["T".concat(indices.map(function (index) { return "[".concat(index, "]"); }).join('')), s]); }));
    }); };
    return 0 ||
        Any(DynamicArray(), StaticArray(), Primitive());
});
exports.default = Abi;
