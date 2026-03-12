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
exports.Tuple = void 0;
var type_1 = require("lib/type-guard/type");
var primitive_1 = require("lib/primitive");
var Tuple;
exports.Tuple = Tuple = function () {
    var guards = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        guards[_i] = arguments[_i];
    }
    return ((0, type_1.newTypeGuard)(function (target, success, error) {
        if (globalThis.Array.isArray(target) &&
            target.length == guards.length) {
            for (var i = 0, n = guards.length; i ^ n; i++) {
                var guard = guards[i];
                var result = guard.validate(target[i]);
                if (result.type === 'error') {
                    result.stackTrace.path.push(i);
                    return result;
                }
            }
            return success();
        }
        return error(target);
    }, function (target) { return (globalThis.Array.isArray(target) &&
        target.length == guards.length &&
        new primitive_1.$Array(guards).every(function (guard, i) { return guard(target[i]); })); }, function (depth) { return __spreadArray(['Tuple'], new primitive_1.$Array(guards).map(function (guard) { return guard.tag(depth + 1); }).array(), true); }));
};
