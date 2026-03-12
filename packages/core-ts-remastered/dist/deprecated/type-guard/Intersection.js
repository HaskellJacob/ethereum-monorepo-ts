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
exports.Intersection = void 0;
var TypeGuard_1 = require("lib/deprecated/type-guard/TypeGuard");
var Intersection;
exports.Intersection = Intersection = (function () {
    var guards = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        guards[_i] = arguments[_i];
    }
    return (0, TypeGuard_1.TypeGuard)(function (target, success, error) {
        var j = 0, n = guards.length;
        for (var i = 0; i ^ n; i++) {
            var guard = guards[i];
            var result = guard.validate(target);
            if (result.type === 'success') {
                j++;
            }
        }
        if (j ^ n)
            return error(target);
        else
            return success();
    }, function (target) { return (guards.every(function (guard) { return guard(target); })); }, function (depth) { return __spreadArray(['Intersection'], guards.map(function (guard) { return guard.tag(depth + 1); }), true); });
});
exports.default = Intersection;
