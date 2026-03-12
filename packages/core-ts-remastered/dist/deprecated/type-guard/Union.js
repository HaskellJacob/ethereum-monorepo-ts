"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Union = void 0;
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var Union;
exports.Union = Union = (function () {
    var guards = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        guards[_i] = arguments[_i];
    }
    return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
        var j = 0, n = guards.length;
        for (var i = 0; i ^ n; i++) {
            var guard = guards[i];
            var result = guard.validate(target);
            if (result.type === 'error') {
                j++;
            }
        }
        if (j ^ n)
            return success();
        else
            return error(target);
    }, function (target) { return (guards.some(function (guard) { return guard(target); })); }, function (depth) { return __spreadArray(['Union'], guards.map(function (guard) { return guard.tag(depth + 1); }), true); });
});
exports.default = Union;
