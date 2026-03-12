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
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Intersection = (function () {
    var _a;
    var guards = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        guards[_i] = arguments[_i];
    }
    return (_a = new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject, trNext) {
        var n = guards.length;
        ;
        (function loop(i, j, guard) {
            if (i === void 0) { i = 0; }
            if (j === void 0) { j = 0; }
            if (guard === void 0) { guard = guards[i]; }
            if (i == n) {
                if (j ^ n)
                    reject(self);
                else
                    resolve(self);
            }
            else {
                guard.validate(target)(function () { return loop(i + 1, j + 1); }, function () { return loop(i + 1, j); }, trNext);
            }
        })();
    }; }; }, 'Intersection', function (depth) { return __spreadArray(['Intersection'], guards.map(function (guard) { return guard.fullTag(depth + 1); }), true); }))
        .own.apply(_a, guards);
});
exports.Intersection = Intersection;
exports.default = Intersection;
