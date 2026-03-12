"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tuple = void 0;
var TypeGuard_1 = require("@jacob-haskell-curry/core/type-guard/TypeGuard");
var Tuple = (function () {
    var guards = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        guards[_i] = arguments[_i];
    }
    return new TypeGuard_1.TypeGuard(function (self) { return function (target) { return function (resolve, reject, trNext) {
        if (globalThis.Array.isArray(target) &&
            guards.length == target.length) {
            var n_1 = target.length;
            ;
            (function loop(i, next) {
                if (i === void 0) { i = 0; }
                if (next === void 0) { next = function () { return loop(i + 1); }; }
                if (i == n_1) {
                    resolve(self);
                }
                else {
                    guards[i].validate(target[i])(next, reject, trNext);
                }
            })();
        }
        else {
            reject(self);
        }
    }; }; }, 'Tuple', function (depth) { return ['Tuple', guards.map(function (guard) { return guard.fullTag(depth + 1); })]; });
});
exports.Tuple = Tuple;
exports.default = Tuple;
