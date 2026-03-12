"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Y = void 0;
var lib_1 = require("lib");
var Y;
exports.Y = Y;
exports.Y = Y = function (gen) { return ((function (x) { return x(x); })((0, lib_1.$create)(function (x) { return gen((function () {
    var as = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        as[_i] = arguments[_i];
    }
    return x(x).apply(void 0, as);
})); }))); };
